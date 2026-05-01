"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Bot, Vote } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-widest text-zinc-400">
            VoteMate
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4 leading-tight">
            Understand Elections.
            <br />
            Vote With Confidence.
          </h1>

          <p className="text-zinc-400 mt-6 max-w-2xl mx-auto text-lg">
            Your personal election navigator. Timelines, steps, reminders, and
            AI guidance built for first-time voters.
          </p>

          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            Get Started <ArrowRight size={18} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {[
            {
              icon: <Vote />,
              title: "Election Journey",
              text: "Know every step from registration to voting day.",
            },
            {
              icon: <Bot />,
              title: "AI Assistant",
              text: "Ask anything about eligibility, IDs, booths and process.",
            },
            {
              icon: <ShieldCheck />,
              title: "Confidence",
              text: "Reduce confusion and vote prepared.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-zinc-400 mt-2">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}