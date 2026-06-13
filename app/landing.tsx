"use client";

import Link from "next/link";

export default function Landing() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-soft via-white to-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-brand">Kealvi</div>
          <div className="flex gap-6 items-center">
            <a href="#features" className="text-sm text-muted hover:text-brand transition">
              Features
            </a>
            <Link
              href="/qa"
              className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-strong transition"
            >
              Enter App
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Community-Driven
            </span>
            <h1 className="mt-6 text-5xl font-bold tracking-tight text-gray-900">
              Ask Questions.
              <br />
              Vote on Polls.
              <br />
              Engage Together.
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed">
              Kealvi is a real-time platform for community questions and polls. Get instant feedback from your audience, improve questions with AI, and make data-driven decisions through interactive polling.
            </p>

            <div className="mt-10 flex gap-4">
              <Link
                href="/qa"
                className="rounded-lg bg-brand px-8 py-3 text-base font-medium text-white hover:bg-brand-strong transition-colors shadow-lg hover:shadow-xl"
              >
                Get Started
              </Link>
              <a
                href="#features"
                className="rounded-lg border-2 border-gray-200 px-8 py-3 text-base font-medium text-gray-900 hover:border-brand hover:text-brand transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-brand to-brand-strong rounded-2xl blur-3xl opacity-20" />
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              <div className="space-y-6">
                {/* Sample Question */}
                <div className="border-b pb-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full bg-brand-soft flex items-center justify-center text-xs font-bold text-brand">
                      Q
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        What's the best way to learn React?
                      </p>
                      <p className="text-sm text-muted mt-1">
                        Asked by Sarah • 2 minutes ago
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 ml-13 flex gap-3">
                    <button className="text-xs text-muted hover:text-brand">
                      👍 Vote (24)
                    </button>
                  </div>
                </div>

                {/* Sample Poll */}
                <div>
                  <p className="font-medium text-gray-900">
                    Favorite JavaScript Framework?
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-blue-500 rounded-full" style={{ width: "45%" }} />
                      <span className="text-xs text-muted">React (45%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-green-500 rounded-full" style={{ width: "30%" }} />
                      <span className="text-xs text-muted">Vue (30%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-purple-500 rounded-full" style={{ width: "25%" }} />
                      <span className="text-xs text-muted">Angular (25%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Powerful Features
            </h2>
            <p className="mt-4 text-lg text-muted">
              Everything you need for community engagement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                ❓
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ask Questions
              </h3>
              <p className="text-muted">
                Post questions in real-time and get responses from your community instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                📊
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Create Polls
              </h3>
              <p className="text-muted">
                Design polls with multiple options and see real-time voting results with percentages.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                ✨
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Improve Questions
              </h3>
              <p className="text-muted">
                Use AI to enhance and clarify your questions for better engagement.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                👍
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Upvote & Support
              </h3>
              <p className="text-muted">
                Show your support for questions and options you care about most.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                🔄
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Live Updates
              </h3>
              <p className="text-muted">
                See votes and new questions update in real-time as they happen.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-brand-soft flex items-center justify-center text-2xl mb-4">
                🎯
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Smart Insights
              </h3>
              <p className="text-muted">
                Get insights from community feedback to make informed decisions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-brand to-brand-strong">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-4xl font-bold text-white">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Join your community and start engaging today
          </p>
          <Link
            href="/qa"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 text-base font-medium text-brand hover:bg-gray-50 transition-colors shadow-lg"
          >
            Enter the App
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="text-sm text-muted">
            © 2024 Kealvi. Community-driven engagement platform.
          </p>
        </div>
      </footer>
    </main>
  );
}
