import { supabase } from "@/lib/supabase";

// GET /api/polls - Get all polls with stats
// GET /api/polls?id=<poll_id> - Get single poll with votes
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const pollId = searchParams.get("id");

  try {
    if (pollId) {
      // Get specific poll with vote counts
      const { data, error } = await supabase.rpc("get_poll_with_votes", {
        p_poll_id: pollId,
      });

      if (error) throw new Error(error.message);
      if (!data || data.length === 0) {
        return Response.json(
          { error: "Poll not found" },
          { status: 404 }
        );
      }

      return Response.json(data[0]);
    }

    // Get all polls with stats
    const { data, error } = await supabase.rpc("list_polls_with_stats");

    if (error) throw new Error(error.message);

    return Response.json({ polls: data || [] });
  } catch (error) {
    console.error("Error fetching polls:", error);
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch polls",
      },
      { status: 500 }
    );
  }
}

// POST /api/polls - Create a new poll
export async function POST(req: Request) {
  const { title, description, options, createdBy } = await req.json();

  if (!title || !options || options.length < 2) {
    return Response.json(
      { error: "Poll must have a title and at least 2 options" },
      { status: 400 }
    );
  }

  try {
    // Create the poll
    const { data: pollData, error: pollError } = await supabase
      .from("polls")
      .insert({
        title,
        description: description || null,
        created_by: createdBy || "Anonymous",
      })
      .select()
      .single();

    if (pollError) throw new Error(pollError.message);

    // Insert poll options
    const optionRows = options.map((text: string, idx: number) => ({
      poll_id: pollData.id,
      option_text: text,
      order_index: idx,
    }));

    const { error: optionsError } = await supabase
      .from("poll_options")
      .insert(optionRows);

    if (optionsError) throw new Error(optionsError.message);

    return Response.json({
      id: pollData.id,
      title: pollData.title,
      options,
    });
  } catch (error) {
    console.error("Error creating poll:", error);
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create poll",
      },
      { status: 500 }
    );
  }
}
