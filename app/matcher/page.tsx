"use client";

import { useState } from "react";
import Link from "next/link";

export default function MatcherPage() {
  const issues = ["Jobs", "Inflation", "Roads", "Education", "Safety"];
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState("");

  const toggleIssue = (issue: string) => {
    if (selected.includes(issue)) {
      setSelected(selected.filter((i) => i !== issue));
    } else if (selected.length < 3) {
      setSelected([...selected, issue]);
    }
  };

  const analyze = () => {
    if (selected.includes("Jobs") || selected.includes("Roads")) {
      setResult(
        "Candidate A aligns more with your priorities based on development and jobs."
      );
    } else {
      setResult(
        "Candidate B aligns more with your priorities based on governance and social policy."
      );
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Issue Matcher</h1>
          <Link href="/dashboard" className="text-zinc-400 hover:text-white">
            Back
          </Link>
        </div>

        <p className="text-zinc-400 mt-3">
          Select up to 3 issues that matter most to you.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">
          {issues.map((issue) => (
            <button
              key={issue}
              onClick={() => toggleIssue(issue)}
              className={`rounded-2xl px-4 py-4 border ${
                selected.includes(issue)
                  ? "bg-white text-black border-white"
                  : "bg-zinc-900 border-zinc-800"
              }`}
            >
              {issue}
            </button>
          ))}
        </div>

        <button
          onClick={analyze}
          className="w-full mt-8 rounded-2xl bg-white text-black py-3 font-semibold"
        >
          Analyze My Priorities
        </button>

        {result && (
          <div className="mt-8 rounded-3xl bg-zinc-900 border border-zinc-800 p-6">
            <h2 className="text-2xl font-bold">Your Match</h2>
            <p className="text-zinc-400 mt-3">{result}</p>
          </div>
        )}
      </div>
    </main>
  );
}