"use client";
import { useState } from "react";
import QuestionsList from "./questions-list";
import PollsList from "./polls-list";
import CreatePollForm from "./create-poll-form";

export default function CombinedFeatures({
  initialQuestions,
  initialHasMore,
}: {
  initialQuestions: any[];
  initialHasMore: boolean;
}) {
  const [activeTab, setActiveTab] = useState<"questions" | "polls">(
    "questions"
  );
  const [showCreatePoll, setShowCreatePoll] = useState(false);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <header className="mb-7">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Live now
        </span>
        <h1 className="text-3xl font-semibold tracking-tight">
          Live Q&amp;A &amp; Polls
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Ask questions, vote on polls, and engage with the community.
        </p>
      </header>

      {/* Tab Navigation */}
      <div className="mb-6 flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("questions")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "questions"
              ? "border-b-2 border-brand text-brand"
              : "text-muted hover:text-brand"
          }`}
        >
          Questions
        </button>
        <button
          onClick={() => setActiveTab("polls")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "polls"
              ? "border-b-2 border-brand text-brand"
              : "text-muted hover:text-brand"
          }`}
        >
          Polls
        </button>
      </div>

      {/* Questions Tab */}
      {activeTab === "questions" && (
        <QuestionsList
          initialQuestions={initialQuestions}
          initialHasMore={initialHasMore}
        />
      )}

      {/* Polls Tab */}
      {activeTab === "polls" && (
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Polls</h2>
            <button
              onClick={() => setShowCreatePoll(!showCreatePoll)}
              className="rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-strong"
            >
              {showCreatePoll ? "Cancel" : "Create Poll"}
            </button>
          </div>

          {showCreatePoll && (
            <CreatePollForm
              onSuccess={() => {
                setShowCreatePoll(false);
              }}
            />
          )}

          <PollsList />
        </div>
      )}
    </main>
  );
}
