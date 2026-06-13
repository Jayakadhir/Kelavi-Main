export interface Poll {
  poll_id: string;
  poll_title: string;
  poll_description: string | null;
  created_by: string;
  total_votes: number;
  options: PollOption[];
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface PollSummary {
  poll_id: string;
  title: string;
  description: string | null;
  created_by: string;
  total_votes: number;
  total_options: number;
  created_at: string;
}

export async function getAllPolls() {
  try {
    const response = await fetch("/api/polls");
    if (!response.ok) throw new Error("Failed to fetch polls");
    return response.json();
  } catch (error) {
    console.error("Error fetching polls:", error);
    throw error;
  }
}

export async function getPoll(pollId: string): Promise<Poll> {
  try {
    const response = await fetch(`/api/polls?id=${pollId}`);
    if (!response.ok) throw new Error("Failed to fetch poll");
    return response.json();
  } catch (error) {
    console.error("Error fetching poll:", error);
    throw error;
  }
}

export async function createPoll(
  title: string,
  options: string[],
  description?: string,
  createdBy?: string
) {
  try {
    const response = await fetch("/api/polls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        options,
        createdBy,
      }),
    });

    if (!response.ok) throw new Error("Failed to create poll");
    return response.json();
  } catch (error) {
    console.error("Error creating poll:", error);
    throw error;
  }
}

export async function voteOnPoll(
  pollId: string,
  optionId: string,
  voterId: string
): Promise<Poll> {
  try {
    const response = await fetch("/api/polls/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pollId,
        optionId,
        voterId,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to vote");
    }

    const result = await response.json();
    return result.poll;
  } catch (error) {
    console.error("Error voting on poll:", error);
    throw error;
  }
}
