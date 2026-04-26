"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <h1 className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-2xl font-bold text-transparent">
            Anshu Kumar
          </h1>

          <nav className="hidden gap-8 md:flex text-sm">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>

         <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2 font-semibold text-black 
  transition-all duration-300 
  hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/30"
>
  Resume
</a>

        </div>
      </header>

     {/* HERO */}
<section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center overflow-hidden bg-black">
  {/* BACKGROUND GLOW LAYERS (NEW) */}
  <motion.div
  animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none"
/>

  <motion.div
  animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none"
/>

  <div className="relative z-10 max-w-4xl">

    {/* TAGLINE (stagger feel) */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400"
    >
      Full Stack Developer • Problem Solver • Builder
    </motion.p>

    {/* NAME (main cinematic focus) */}
    <motion.h1
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent"
    >
      Anshu Kumar
    </motion.h1>

    {/* SUBTITLE */}
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className="mt-6 text-xl md:text-3xl text-gray-300 font-semibold"
    >
      I build scalable web apps & high-performance digital systems
    </motion.h2>

    {/* STATS (stagger reveal feel) */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-6 text-gray-400 text-sm md:text-base space-y-1"
    >
      <p>• 350+ DSA Problems Solved</p>
      <p>• Hackathon Winner</p>
      <p>• 10+ Full Stack Projects Built</p>
    </motion.div>

    {/* DESCRIPTION */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="mx-auto mt-8 max-w-2xl text-gray-400 leading-7"
    >
      Final-year Computer Science student focused on building production-ready full stack applications
      using MERN, Next.js, Spring Boot and AI integrations.
    </motion.p>

    {/* BUTTONS (premium hover feel) */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.7 }}
      className="mt-10 flex justify-center gap-4 flex-wrap"
    >
      <a
        href="#projects"
        className="bg-white text-black px-8 py-4 rounded-xl font-semibold 
        hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 
        transition-all duration-300"
      >
        View Projects
      </a>

      <a
        href="#contact"
        className="border border-white/20 px-8 py-4 rounded-xl 
        hover:border-cyan-400 hover:scale-105 transition-all duration-300"
      >
        Contact Me
      </a>
    </motion.div>

  </div>
</section>
      {/* ABOUT */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 py-24 text-center"
      >

        <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>

        <p className="text-gray-400 max-w-3xl mx-auto leading-8">
          Full Stack Developer focused on scalable systems, backend architecture, and modern UI development.
          I enjoy turning complex problems into clean, production-ready solutions.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {[
            ["Experience", "React Developer Intern with real-world full stack experience."],
            ["Strength", "MERN Stack, APIs, System Design Basics."],
            ["Mindset", "Product thinking + clean architecture + scalability."]
          ].map(([title, desc]) => (
            <div key={title} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-cyan-400 transition">
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}

        </div>
      </motion.section>

      {/* PROJECTS */}
<motion.section
  id="projects"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="max-w-6xl mx-auto px-6 py-24"
>

  <h2 className="text-center text-4xl md:text-5xl font-bold mb-12">
    Featured Projects
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    {[
      {
        title: "ZENORA – AI Mental Health Platform",
        slug: "zenora",
        desc: "AI-powered sentiment analysis using NLP and Flask.",
        tech: "React • Flask • NLP • MongoDB",
        impact: "Improved emotion detection accuracy"
      },
      {
        title: "ShopSphere – E-Commerce Platform",
        slug: "shopsphere",
        desc: "Full stack MERN e-commerce system.",
        tech: "MERN Stack",
        impact: "Handled multi-user cart & orders"
      },
      {
        title: "Movie Ticket System",
        slug: "movie-ticket",
        desc: "Real-time seat booking system.",
        tech: "React • Node • MongoDB",
        impact: "Optimized booking API latency"
      },
      {
        title: "Eye Controlled Game",
        slug: "eye-game",
        desc: "OpenCV + MediaPipe based eye tracking game.",
        tech: "Python • OpenCV",
        impact: "Real-time gaze tracking system"
      }
    ].map((p) => (
      
      <Link key={p.slug} href={`/projects/${p.slug}`}>
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400 hover:-translate-y-2 transition duration-300 cursor-pointer">

          <h3 className="text-xl font-bold mb-3">
            {p.title}
          </h3>

          <p className="text-gray-400 text-sm mb-4">
            {p.desc}
          </p>

          <p className="text-cyan-400 text-sm mb-2">
            {p.tech}
          </p>

          <p className="text-gray-500 text-xs">
            {p.impact}
          </p>

        </div>
      </Link>

    ))}

  </div>
</motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            Technical Skills
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Full-stack developer focused on scalable systems and strong fundamentals.
          </p>
        </div>

        <div className="space-y-10 text-center">

          {[
            ["Core Development", "React.js · Next.js · Node.js · Express.js · Java · MongoDB · Spring Boot"],
            ["Backend & System Design", "REST APIs · JWT Auth · MVC Architecture · Database Design"],
            ["Frontend Engineering", "Responsive UI · Tailwind CSS · Framer Motion · Component Design"],
            ["Problem Solving", "300+ DSA Problems · Algorithms · Debugging · Optimization"],
            ["Tools & Workflow", "Git · GitHub · Postman · Vercel · VS Code · Render"]
          ].map(([title, value]) => (
            <div key={title}>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">
                {title}
              </h3>
              <p className="text-gray-300">{value}</p>
            </div>
          ))}

        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center py-24 px-6"
      >

        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Let’s Work Together
        </h2>

        <p className="text-gray-400 mb-6">
          Open for internships, full-time roles & freelance projects.
        </p>

        <div className="space-y-2 text-gray-300">
          <p>📧 anshuparihar848@gmail.com</p>
          <p>📱 +91 9302278207</p>
        </div>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">

          <a className="border px-6 py-3 rounded-xl hover:border-cyan-400 transition" href="https://github.com">
            GitHub
          </a>

          <a className="border px-6 py-3 rounded-xl hover:border-cyan-400 transition" href="https://linkedin.com">
            LinkedIn
          </a>

<a
  href="/resume.pdf"
  download
  className="border px-6 py-3 rounded-xl font-semibold text-white bg-transparent
  hover:border-cyan-400 hover:text-cyan-300 transition"
>
  Download Resume
</a>

        </div>

      </motion.section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 text-center py-6 text-gray-500">
        © 2026 Anshu Kumar — Built with Next.js
      </footer>

    </main>
  );
}