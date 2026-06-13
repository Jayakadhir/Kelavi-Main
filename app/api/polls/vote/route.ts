import { supabase } from "@/lib/supabase";

// POST /api/polls/vote - Vote on a poll option
export async function POST(req: Request) {
  const { pollId, optionId, voterId } = await req.json();

  if (!pollId || !optionId || !voterId) {
    return Response.json(
      { error: "pollId, optionId, and voterId are required" },
      { status: 400 }
    );
  }

  try {
    // Check if option belongs to the poll
    const { data: optionData, error: optionError } = await supabase
      .from("poll_options")
      .select("id")
      .eq("id", optionId)
      .eq("poll_id", pollId)
      .single();

    if (optionError || !optionData) {
      return Response.json(
        { error: "Invalid poll or option" },
        { status: 400 }
      );
    }

    // Insert the vote
    const { error } = await supabase
      .from("poll_votes")
      .insert({
        poll_id: pollId,
        option_id: optionId,
        voter_id: voterId,
      })
      .select();

    if (error) {
      // Handle duplicate vote
      if (error.code === "23505") {
        return Response.json(
          { error: "You have already voted on this poll", alreadyVoted: true },
          { status: 409 }
        );
      }
      throw new Error(error.message);
    }

    // Get updated poll with vote counts
    const { data: updatedPoll, error: pollError } = await supabase.rpc(
      "get_poll_with_votes",
      { p_poll_id: pollId }
    );

    if (pollError) throw new Error(pollError.message);

    return Response.json({
      success: true,
      poll: updatedPoll?.[0],
    });
  } catch (error) {
    console.error("Error voting on poll:", error);
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to vote on poll",
      },
      { status: 500 }
    );
  }
}
