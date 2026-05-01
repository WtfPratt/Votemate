"use client";

import { useState } from "react";
import Link from "next/link";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I’m VoteMate. Ask me anything about elections, registration, IDs, booths, or voting.",
    },
  ]);

  const getReply = (question: string) => {
    const q = question.toLowerCase();

    if (q.includes("register")) {
      return "You can register by visiting the official voter portal, filling your details, and submitting ID/address proof.";
    }

    if (q.includes("id")) {
      return "Carry a valid photo ID such as voter ID, Aadhaar, passport, or other approved documents.";
    }

    if (q.includes("booth")) {
      return "You can find your polling booth through your voter slip or official election website.";
    }

    if (q.includes("moved")) {
      return "If you changed city or address, update your voter registration before the deadline.";
    }

    return "I can help with voter registration, eligibility, documents, polling booth search, and voting day steps.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    const botMsg = { role: "assistant", text: getReply(input) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">AI Election Assistant</h1>

          <Link
            href="/dashboard"
            className="text-zinc-400 hover:text-white"
          >
            Back
          </Link>
        </div>

        <div className="mt-6 rounded-3xl bg-zinc-900 border border-zinc-800 p-6 h-[500px] overflow-y-auto space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-4 rounded-2xl max-w-[80%] ${
                msg.role === "user"
                  ? "ml-auto bg-white text-black"
                  : "bg-zinc-800"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about registration, IDs..."
            className="flex-1 rounded-2xl bg-zinc-900 border border-zinc-800 px-4 py-3 outline-none"
          />

          <button
            onClick={sendMessage}
            className="px-6 rounded-2xl bg-white text-black font-semibold"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}