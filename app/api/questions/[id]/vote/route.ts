import { supabase } from "@/lib/supabase";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: questionId } = await params;
    const body = await req.json();
    const voterId = body.voterId;

    if (!voterId) {
      return Response.json(
        { error: "voterId is required" },
        { status: 400 }
      );
    }

    // Check if vote already exists
    const { data: existingVote } = await supabase
      .from("votes")
      .select("id")
      .eq("question_id", questionId)
      .eq("voter_id", voterId)
      .single();

    if (existingVote) {
      return Response.json(
        { error: "You have already voted for this question", alreadyVoted: true },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("votes")
      .insert({
        question_id: questionId,
        voter_id: voterId,
      })
      .select();

    if (error) {
      console.error("SUPABASE ERROR:", error);

      return Response.json(
        {
          error: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        data,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("SERVER ERROR:", err);

    return Response.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}