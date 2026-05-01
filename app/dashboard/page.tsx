"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("votemate-user");
    if (data) setUser(JSON.parse(data));
  }, []);

  const steps = [
    { title: "Check Eligibility", done: true },
    { title: "Register as Voter", done: true },
    { title: "Verify Name on Roll", done: false },
    { title: "Find Polling Booth", done: false },
    { title: "Vote Day Ready", done: false },
  ];

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-zinc-400 uppercase tracking-widest text-sm">
            VoteMate Dashboard
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Welcome{user?.age ? `, Age ${user.age}` : ""}.
          </h1>

          <p className="text-zinc-400 mt-2">
            {user?.state || "Your State"} • {user?.language || "English"}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6">
            <p className="text-zinc-400">Election Countdown</p>
            <h2 className="text-5xl font-bold mt-3">18</h2>
            <p className="mt-2 text-zinc-400">Days Remaining</p>
          </div>

          <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6">
            <p className="text-zinc-400">Next Step</p>
            <h2 className="text-2xl font-semibold mt-3">
              Verify your voter roll name
            </h2>
            <p className="text-zinc-500 mt-2 text-sm">
              Avoid last-minute issues before election day.
            </p>
          </div>

          <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6">
            <p className="text-zinc-400">Quick Actions</p>

            <div className="flex flex-col gap-3 mt-4">
              <Link
                href="/chat"
                className="rounded-2xl bg-white text-black px-4 py-3 font-semibold text-center"
              >
                Ask AI Assistant
              </Link>

              <Link
                href="/compare"
                className="rounded-2xl bg-zinc-800 px-4 py-3 font-semibold text-center"
              >
                Compare Candidates
              </Link>
              <Link
                 href="/checklist"
                 className="rounded-2xl bg-zinc-800 px-4 py-3 font-semibold text-center"
              >
               Voting Day Checklist
              </Link>
              
              <Link
                href="/onboarding"
                className="rounded-2xl bg-zinc-800 px-4 py-3 font-semibold text-center"
              >
                Restart Setup
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 mt-8">
          <h2 className="text-2xl font-bold">Election Journey</h2>

          <div className="space-y-4 mt-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-zinc-800 rounded-2xl px-4 py-4"
              >
                <span>{step.title}</span>
                <span className="text-xl">
                  {step.done ? "✅" : "⚪"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}