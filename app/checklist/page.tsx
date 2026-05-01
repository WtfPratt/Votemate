"use client";

import Link from "next/link";

export default function ChecklistPage() {
  const items = [
    "Carry a valid photo ID",
    "Verify your polling booth location",
    "Check voting timings",
    "Carry water if lines are long",
    "Follow polling booth instructions",
    "Double-check your vote before confirming",
    "Know your rights if issues occur",
  ];

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Voting Day Checklist</h1>

          <Link
            href="/dashboard"
            className="text-zinc-400 hover:text-white"
          >
            Back
          </Link>
        </div>

        <p className="text-zinc-400 mt-3">
          Everything you need before heading to vote.
        </p>

        <div className="space-y-4 mt-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <span>✅</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}