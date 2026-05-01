"use client";

import Link from "next/link";
import { useState } from "react";

export default function ComparePage() {
  const [candidateA] = useState({
    name: "Candidate A",
    education: "MBA",
    jobs: 8,
    transparency: 82,
  });

  const [candidateB] = useState({
    name: "Candidate B",
    education: "Law",
    jobs: 6,
    transparency: 74,
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Candidate Compare</h1>

          <Link href="/dashboard" className="text-zinc-400 hover:text-white">
            Back
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {[candidateA, candidateB].map((c, i) => (
            <div
              key={i}
              className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6"
            >
              <h2 className="text-2xl font-bold">{c.name}</h2>

              <div className="space-y-4 mt-6">
                <div>
                  <p className="text-zinc-400">Education</p>
                  <p>{c.education}</p>
                </div>

                <div>
                  <p className="text-zinc-400">Jobs Focus Score</p>
                  <p>{c.jobs}/10</p>
                </div>

                <div>
                  <p className="text-zinc-400">Transparency</p>
                  <p>{c.transparency}/100</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 mt-8">
          <h2 className="text-2xl font-bold">AI Summary</h2>
          <p className="text-zinc-400 mt-3">
            Candidate A appears stronger on jobs and transparency. Candidate B
            has a legal background and governance experience.
          </p>
        </div>
      </div>
    </main>
  );
}