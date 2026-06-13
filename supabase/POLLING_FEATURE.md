# Polling Feature Implementation Guide

## Overview
This document describes the complete polling feature added to the Kealvi Q&A platform. The feature allows users to create and vote on polls with real-time results.

## Database Schema

### Tables Created

#### 1. `polls`
Stores poll metadata
- `id` (UUID): Primary key
- `title` (TEXT): Poll question/title
- `description` (TEXT): Optional poll description
- `created_by` (TEXT): Creator's name/identifier
- `created_at` (TIMESTAMPTZ): Timestamp of poll creation
- `updated_at` (TIMESTAMPTZ): Last update timestamp

#### 2. `poll_options`
Stores individual poll options/choices
- `id` (UUID): Primary key
- `poll_id` (UUID): Foreign key to polls
- `option_text` (TEXT): The option choice text
- `order_index` (INT): Display order
- `created_at` (TIMESTAMPTZ): Timestamp

#### 3. `poll_votes`
Stores votes on poll options (one row per vote)
- `id` (UUID): Primary key
- `poll_id` (UUID): Foreign key to polls
- `option_id` (UUID): Foreign key to poll_options
- `voter_id` (TEXT): Unique voter identifier
- `created_at` (TIMESTAMPTZ): Timestamp
- **Unique Constraint**: `(poll_id, voter_id)` - Prevents duplicate votes from same voter

### Indexes Created
- `polls_created_at_idx`: On polls(created_at desc) for sorting
- `poll_options_poll_id_idx`: On poll_options(poll_id)
- `poll_votes_poll_id_idx`: On poll_votes(poll_id)
- `poll_votes_option_id_idx`: On poll_votes(option_id)

### Database Functions

#### `get_poll_with_votes(p_poll_id uuid)`
Returns a single poll with all options and vote counts/percentages
```sql
SELECT poll_id, title, description, created_by, total_votes, options (as JSON array)
```

#### `list_polls_with_stats()`
Returns all polls with summary statistics
```sql
SELECT poll_id, title, description, created_by, total_votes, total_options, created_at
```

#### `get_user_poll_vote(p_poll_id uuid, p_voter_id text)`
Check if a user has already voted and get their vote

## API Endpoints

### GET /api/polls
Fetch all polls with statistics
```bash
curl http://localhost:3000/api/polls
```

Response:
```json
{
  "polls": [
    {
      "poll_id": "uuid",
      "title": "Which framework?",
      "total_votes": 42,
      "total_options": 5,
      "created_at": "2026-06-13T..."
    }
  ]
}
```

### GET /api/polls?id={pollId}
Fetch specific poll with vote counts and percentages
```bash
curl http://localhost:3000/api/polls?id=<poll-id>
```

Response:
```json
{
  "poll_id": "uuid",
  "poll_title": "Which JavaScript framework?",
  "poll_description": "React, Vue, Angular?",
  "created_by": "Admin",
  "total_votes": 42,
  "options": [
    {
      "id": "uuid",
      "text": "React",
      "votes": 20,
      "percentage": 47.62
    }
  ]
}
```

### POST /api/polls
Create a new poll
```bash
curl -X POST http://localhost:3000/api/polls \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Your poll question?",
    "description": "Optional description",
    "options": ["Option 1", "Option 2", "Option 3"],
    "createdBy": "Your Name"
  }'
```

Response:
```json
{
  "id": "uuid",
  "title": "Your poll question?",
  "options": ["Option 1", "Option 2", "Option 3"]
}
```

### POST /api/polls/vote
Vote on a poll option
```bash
curl -X POST http://localhost:3000/api/polls/vote \
  -H "Content-Type: application/json" \
  -d '{
    "pollId": "<poll-uuid>",
    "optionId": "<option-uuid>",
    "voterId": "<unique-voter-id>"
  }'
```

Response:
```json
{
  "success": true,
  "poll": {
    "poll_id": "uuid",
    "poll_title": "Which framework?",
    "options": [
      {
        "id": "uuid",
        "text": "React",
        "votes": 21,
        "percentage": 48.84
      }
    ]
  }
}
```

## Frontend Components

### PollsList Component (`app/polls-list.tsx`)
Main React component for displaying and interacting with polls

**Features:**
- Display list of all polls with vote counts
- Expandable poll detail view
- Live voting with optimistic UI updates
- Error handling and loading states
- Progress bars showing vote percentages
- Duplicate vote prevention

**Usage:**
```tsx
import PollsList from '@/app/polls-list';

export default function Page() {
  return <PollsList />;
}
```

## Library Functions (`lib/polls.ts`)

### `getAllPolls()`
Fetch all polls with statistics

### `getPoll(pollId: string)`
Fetch specific poll with vote counts

### `createPoll(title, options, description?, createdBy?)`
Create a new poll

### `voteOnPoll(pollId, optionId, voterId)`
Vote on a poll option

## Setup Instructions

### 1. Create Database Schema
Copy and run `supabase/polling_feature.sql` in the Supabase SQL Editor

### 2. Integrate into UI
Add the PollsList component to your page:
```tsx
import PollsList from '@/app/polls-list';

export default function Page() {
  return (
    <main>
      <PollsList />
    </main>
  );
}
```

### 3. Test the Feature
- Navigate to the polls section
- Expand a poll to see options and vote counts
- Click an option to vote
- Verify vote counts update in real-time

## Features

✅ Create polls with multiple options
✅ Vote on polls (one vote per user per poll)
✅ Real-time vote count updates
✅ Vote percentage calculations
✅ Duplicate vote prevention
✅ Error handling and user feedback
✅ Optimistic UI updates
✅ Responsive design with Tailwind CSS

## Limitations & Future Enhancements

- No poll editing or deletion (can be added)
- No poll expiration dates (can be added)
- No poll categories or search (can be added)
- No anonymous voting toggle (can be added)
- No multiple answer polls (can be added)

## Database Queries

### Sample Queries

Get poll with all details:
```sql
SELECT * FROM get_poll_with_votes('poll-id-uuid');
```

Get all polls sorted by newest:
```sql
SELECT * FROM list_polls_with_stats() LIMIT 10;
```

Get user's vote on a specific poll:
```sql
SELECT * FROM get_user_poll_vote('poll-id', 'voter-id');
```

Manually delete a poll and all its data:
```sql
DELETE FROM polls WHERE id = 'poll-id-uuid';
```

Get top 5 most voted polls:
```sql
SELECT poll_id, title, total_votes 
FROM list_polls_with_stats() 
ORDER BY total_votes DESC 
LIMIT 5;
```

## Error Handling

The API handles the following errors gracefully:

- **400 Bad Request**: Missing required fields or invalid poll/option
- **404 Not Found**: Poll or option doesn't exist
- **409 Conflict**: User has already voted on this poll
- **500 Internal Server Error**: Database or server error

## Performance Considerations

- Indexes on frequently queried columns (poll_id, created_at)
- Unique constraint on (poll_id, voter_id) prevents duplicate votes at database level
- Vote counts calculated at query time (can be cached in Redis for high-traffic scenarios)
- Limited to 10 polls per page in list view

## Security Notes

- Voter ID is generated from browser localStorage (pseudonymous)
- Database unique constraint prevents duplicate votes
- All inputs are validated server-side
- SQL queries use Supabase SDK (protected from injection)
