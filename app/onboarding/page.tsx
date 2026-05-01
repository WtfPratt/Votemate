"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function OnboardingPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    age: "",
    state: "",
    firstTime: "yes",
    language: "English",
  });

  const handleSubmit = () => {
    localStorage.setItem("votemate-user", JSON.stringify(form));
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
        >
          <p className="text-zinc-400 text-sm uppercase tracking-widest">
            Personalize Your Journey
          </p>

          <h1 className="text-4xl font-bold mt-3">
            Let’s get you voting-ready
          </h1>

          <div className="space-y-5 mt-8">
            <div>
              <label className="block mb-2 text-zinc-300">Age</label>
              <input
                className="w-full rounded-2xl bg-zinc-800 px-4 py-3 outline-none"
                placeholder="Enter your age"
                value={form.age}
                onChange={(e) =>
                  setForm({ ...form, age: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block mb-2 text-zinc-300">State</label>
              <input
                className="w-full rounded-2xl bg-zinc-800 px-4 py-3 outline-none"
                placeholder="Andhra Pradesh"
                value={form.state}
                onChange={(e) =>
                  setForm({ ...form, state: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block mb-2 text-zinc-300">
                First-time voter?
              </label>
              <select
                className="w-full rounded-2xl bg-zinc-800 px-4 py-3 outline-none"
                value={form.firstTime}
                onChange={(e) =>
                  setForm({ ...form, firstTime: e.target.value })
                }
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-zinc-300">
                Preferred Language
              </label>
              <select
                className="w-full rounded-2xl bg-zinc-800 px-4 py-3 outline-none"
                value={form.language}
                onChange={(e) =>
                  setForm({ ...form, language: e.target.value })
                }
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Telugu</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-8 rounded-2xl bg-white text-black font-semibold py-3 hover:scale-[1.02] transition"
          >
            Continue
          </button>
        </motion.div>
      </div>
    </main>
  );
}