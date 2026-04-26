"use client";

import { motion } from "framer-motion";
import { use } from "react";

type Project = {
  title: string;
  desc: string;
  tech: string;
  impact: string;
  problem: string;
  solution: string;
};

const projects: Record<string, Project> = {
  zenora: {
    title: "ZENORA – AI Mental Health Platform",
    desc:
      "AI-powered mental health analytics platform that analyzes user journal entries using NLP to detect emotional states and generate personalized insights.",
    problem:
      "Users lack awareness of emotional patterns and have no affordable mental health tracking tools.",
    solution:
      "Built AI journaling system with sentiment analysis + mood tracking + chatbot support.",
    tech:
      "React, Flask, MongoDB, NLP (VADER/Transformers), JWT",
    impact:
      "Improved emotional self-awareness using AI-driven insights.",
  },

  shopsphere: {
    title: "ShopSphere – E-Commerce Platform",
    desc: "Full-stack MERN e-commerce platform with auth, cart, orders.",
    problem: "Small businesses need scalable online store systems.",
    solution: "Built secure MERN system with optimized APIs.",
    tech: "MongoDB, Express, React, Node",
    impact: "Improved e-commerce scalability.",
  },

  "movie-ticket": {
    title: "Movie Ticket Booking System",
    desc: "Real-time seat booking system.",
    problem: "Concurrency issues in booking systems.",
    solution: "Optimized DB + real-time seat updates.",
    tech: "React, Node, MongoDB",
    impact: "Reduced booking latency.",
  },

  "eye-game": {
    title: "Eye Controlled Game",
    desc: "Eye tracking based game using computer vision.",
    problem: "No hands-free interaction system.",
    solution: "Used OpenCV + MediaPipe for gaze tracking.",
    tech: "Python, OpenCV, MediaPipe",
    impact: "Enabled accurate hands-free control.",
  },
};

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // ✅ FIX for Next.js 16
  const { slug } = use(params);
  const key = slug?.toLowerCase();

  const project = projects[key];

  if (!project) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-red-400 text-2xl">Project Not Found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-14">

      {/* BACK BUTTON */}
     <div className="max-w-5xl mx-auto mb-10">
  <a
    href="/#projects"
    className="inline-flex items-center gap-2 px-5 py-2 rounded-full 
    border border-cyan-400/40 bg-white/5 
    text-cyan-300 text-sm font-medium
    backdrop-blur-md
    shadow-[0_0_15px_rgba(34,211,238,0.15)]
    transition-all duration-300
    hover:bg-cyan-400/10 
    hover:border-cyan-300
    hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]
    hover:-translate-y-0.5"
  >
    ← Back to Projects
  </a>
</div>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl"
      >

        <h1 className="text-4xl font-bold text-cyan-400">
          {project.title}
        </h1>

        <p className="mt-6 text-gray-300 text-lg leading-8">
          {project.desc}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-black/30 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-cyan-300 font-semibold mb-2">Problem</h3>
            <p className="text-gray-300 text-sm">{project.problem}</p>
          </div>

          <div className="bg-black/30 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-cyan-300 font-semibold mb-2">Solution</h3>
            <p className="text-gray-300 text-sm">{project.solution}</p>
          </div>

        </div>

        <div className="mt-8 bg-black/30 border border-white/10 p-6 rounded-2xl">
          <h3 className="text-cyan-300 font-semibold mb-2">Tech Stack</h3>
          <p className="text-gray-300 text-sm">{project.tech}</p>
        </div>

        <div className="mt-6 bg-black/30 border border-white/10 p-6 rounded-2xl">
          <h3 className="text-cyan-300 font-semibold mb-2">Impact</h3>
          <p className="text-gray-300 text-sm">{project.impact}</p>
        </div>

      </motion.div>
    </main>
  );
}