-- Polling Feature Schema - FIXED FOR SUPABASE
-- Run this in the Supabase SQL Editor to add polling functionality

-- ── polls table ──────────────────────────────────────────────────────────────
create table polls (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  created_by  text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── poll_options table ───────────────────────────────────────────────────────
create table poll_options (
  id          uuid primary key default gen_random_uuid(),
  poll_id     uuid not null references polls(id) on delete cascade,
  option_text text not null,
  order_index int not null,
  created_at  timestamptz default now()
);

-- ── poll_votes table ────────────────────────────────────────────────────────
create table poll_votes (
  id           uuid primary key default gen_random_uuid(),
  poll_id      uuid not null references polls(id) on delete cascade,
  option_id    uuid not null references poll_options(id) on delete cascade,
  voter_id     text not null,
  created_at   timestamptz default now(),
  unique (poll_id, voter_id)
);

-- ── indexes for performance ──────────────────────────────────────────────────
create index polls_created_at_idx on polls (created_at desc);
create index poll_options_poll_id_idx on poll_options (poll_id);
create index poll_votes_poll_id_idx on poll_votes (poll_id);
create index poll_votes_option_id_idx on poll_votes (option_id);

-- ── FIXED function to get poll with vote counts ──────────────────────────────
-- Returns polls with all options and their vote counts
-- Uses CTEs to avoid nesting aggregate functions
create or replace function get_poll_with_votes(p_poll_id uuid)
returns table (
  poll_id uuid,
  poll_title text,
  poll_description text,
  created_by text,
  total_votes bigint,
  options json
) as $$
with total_votes_cte as (
  select count(*) as total
  from poll_votes
  where poll_id = p_poll_id
),
option_votes_cte as (
  select 
    po.id,
    po.option_text,
    po.order_index,
    count(pv.id) as vote_count
  from poll_options po
  left join poll_votes pv on po.id = pv.option_id
  where po.poll_id = p_poll_id
  group by po.id, po.option_text, po.order_index
)
select
  p.id,
  p.title,
  p.description,
  p.created_by,
  tv.total,
  json_agg(
    json_build_object(
      'id', ov.id,
      'text', ov.option_text,
      'votes', ov.vote_count,
      'percentage', case
        when tv.total = 0 then 0
        else round(100.0 * ov.vote_count / tv.total, 2)
      end
    )
    order by ov.order_index
  )
from polls p
cross join total_votes_cte tv
left join option_votes_cte ov on true
where p.id = p_poll_id
group by p.id, p.title, p.description, p.created_by, tv.total;
$$ language sql;

-- ── function to list all polls with vote counts ──────────────────────────────
create or replace function list_polls_with_stats()
returns table (
  poll_id uuid,
  title text,
  description text,
  created_by text,
  total_votes bigint,
  total_options bigint,
  created_at timestamptz
) as $$
select
  p.id,
  p.title,
  p.description,
  p.created_by,
  count(pv.id),
  count(distinct po.id),
  p.created_at
from polls p
left join poll_options po on p.id = po.poll_id
left join poll_votes pv on po.id = pv.option_id
group by p.id, p.title, p.description, p.created_by, p.created_at
order by p.created_at desc;
$$ language sql;

-- ── function to get user's vote on a poll ────────────────────────────────────
create or replace function get_user_poll_vote(p_poll_id uuid, p_voter_id text)
returns table (
  option_id uuid,
  option_text text
) as $$
select
  po.id,
  po.option_text
from poll_votes pv
join poll_options po on pv.option_id = po.id
where pv.poll_id = p_poll_id and pv.voter_id = p_voter_id
limit 1;
$$ language sql;

-- ── seed sample polls ─────────────────────────────────────────────────────────
insert into polls (title, description, created_by) values
  ('Which JavaScript framework do you prefer?', 'React, Vue, or Angular?', 'Admin'),
  ('How many hours do you code per day?', 'On average', 'Admin'),
  ('What is your favorite programming language?', 'Pick your top choice', 'Admin');

-- Seed poll options for first poll
insert into poll_options (poll_id, option_text, order_index)
select id, option_text, idx
from polls,
  lateral (values
    (1, 'React'),
    (2, 'Vue'),
    (3, 'Angular'),
    (4, 'Svelte'),
    (5, 'Other')
  ) as opts(idx, option_text)
where polls.title = 'Which JavaScript framework do you prefer?';

-- Seed poll options for second poll
insert into poll_options (poll_id, option_text, order_index)
select id, option_text, idx
from polls,
  lateral (values
    (1, '1-3 hours'),
    (2, '4-6 hours'),
    (3, '7-9 hours'),
    (4, '10+ hours')
  ) as opts(idx, option_text)
where polls.title = 'How many hours do you code per day?';

-- Seed poll options for third poll
insert into poll_options (poll_id, option_text, order_index)
select id, option_text, idx
from polls,
  lateral (values
    (1, 'JavaScript'),
    (2, 'Python'),
    (3, 'TypeScript'),
    (4, 'Go'),
    (5, 'Rust'),
    (6, 'Java')
  ) as opts(idx, option_text)
where polls.title = 'What is your favorite programming language?';
