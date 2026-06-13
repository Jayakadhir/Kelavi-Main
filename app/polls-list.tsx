"use client";
import { useState, useEffect } from "react";
import { getVoterId } from "@/lib/voter";
import { getAllPolls, voteOnPoll, type Poll, type PollSummary } from "@/lib/polls";

export default function PollsList() {
  const [polls, setPolls] = useState<PollSummary[]>([]);
  const [expandedPollId, setExpandedPollId] = useState<string | null>(null);
  const [pollDetails, setPollDetails] = useState<Record<string, Poll>>({});
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPolls();
  }, []);

  async function fetchPolls() {
    try {
      setLoading(true);
      const data = await getAllPolls();
      setPolls(data.polls || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load polls");
    } finally {
      setLoading(false);
    }
  }

  async function expandPoll(pollId: string) {
    if (expandedPollId === pollId) {
      setExpandedPollId(null);
      return;
    }

    try {
      const poll = polls.find((p) => p.poll_id === pollId);
      if (!poll) return;

      // Fetch detailed poll if not already cached
      if (!pollDetails[pollId]) {
        const response = await fetch(`/api/polls?id=${pollId}`);
        if (!response.ok) throw new Error("Failed to fetch poll details");
        const data = await response.json();
        setPollDetails((prev) => ({ ...prev, [pollId]: data }));
      }

      setExpandedPollId(pollId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load poll details");
    }
  }

  async function handleVote(pollId: string, optionId: string) {
    const voterId = getVoterId();
    if (!voterId) {
      setError("Could not get voter ID");
      return;
    }

    try {
      setVoting(true);
      const updated = await voteOnPoll(pollId, optionId, voterId);
      setPollDetails((prev) => ({ ...prev, [pollId]: updated }));
      await fetchPolls();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to vote");
    } finally {
      setVoting(false);
    }
  }

  if (loading)
    return (
      <div className="text-center text-sm text-muted">Loading polls...</div>
    );

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-semibold">Polls</h2>

      {error && (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {polls.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted">
          No polls yet
        </p>
      ) : (
        <div className="space-y-3">
          {polls.map((poll) => (
            <div key={poll.poll_id}>
              <button
                onClick={() => expandPoll(poll.poll_id)}
                className="w-full rounded-2xl border bg-surface p-4 text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-semibold">{poll.title}</h3>
                <p className="mt-1 text-xs text-muted">
                  {poll.total_votes} votes • {poll.total_options} options
                </p>
              </button>

              {expandedPollId === poll.poll_id && pollDetails[poll.poll_id] && (
                <div className="mt-3 space-y-2 rounded-2xl border bg-surface-subtle p-4">
                  {pollDetails[poll.poll_id].options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleVote(poll.poll_id, option.id)}
                      disabled={voting}
                      className="w-full text-left rounded-xl border bg-white p-3 transition-colors hover:bg-brand-soft disabled:opacity-50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{option.text}</span>
                        <span className="text-xs font-semibold text-muted">
                          {option.votes} ({option.percentage}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full bg-brand transition-all"
                          style={{ width: `${option.percentage}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
