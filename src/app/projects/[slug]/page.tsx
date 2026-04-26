// type Project = {
//   title: string;
//   desc: string;
//   tech: string;
//   impact: string;
//   problem: string;
//   solution: string;
// };

// const projects: Record<string, Project> = {
//   zenora: {
//     title: "ZENORA – AI Mental Health Platform",
//     desc:
//       "AI-powered mental health analytics platform that analyzes user journal entries using NLP to detect emotional states and generate personalized mental wellness insights.",
//     problem:
//       "Most users lack awareness of their emotional patterns and do not have access to affordable, continuous mental health tracking tools.",
//     solution:
//       "Built an AI-driven journaling system that performs sentiment analysis on user inputs, visualizes mood trends, and provides chatbot-based emotional support.",
//     tech:
//       "React.js + Tailwind CSS, Flask (Python NLP), MongoDB, JWT Authentication, VADER/Transformers (Sentiment Analysis), Vercel + Render Deployment",
//     impact:
//       "Enhanced emotional self-awareness through AI-based sentiment analysis and continuous mood tracking system.",
//   },

//   shopsphere: {
//     title: "ShopSphere – E-Commerce Platform",
//     desc:
//       "Full-stack MERN e-commerce platform with authentication, product catalog, cart system, and order management.",
//     problem:
//       "Small businesses lack a scalable and efficient digital platform for online sales and order management.",
//     solution:
//       "Built a full-stack MERN system with secure authentication, optimized APIs, and responsive UI.",
//     tech:
//       "MongoDB, Express, React, Node (MERN) | JWT Auth | REST APIs | Tailwind CSS",
//     impact:
//       "Improved scalability and performance of e-commerce workflows.",
//   },

//   "movie-ticket": {
//     title: "Movie Ticket Booking System",
//     desc:
//       "Real-time ticket booking system with dynamic seat selection and optimized backend performance.",
//     problem:
//       "Traditional booking systems lack real-time seat updates and suffer from concurrency issues.",
//     solution:
//       "Built a real-time booking system with optimized DB queries and instant UI updates.",
//     tech:
//       "React.js, Node.js, MongoDB | REST APIs | Real-time state handling",
//     impact:
//       "Reduced booking latency and improved real-time seat allocation.",
//   },

//   "eye-game": {
//     title: "Eye Controlled Game",
//     desc:
//       "Computer vision-based game using eye tracking for hands-free interaction.",
//     problem:
//       "Traditional gaming requires physical input devices, limiting accessibility.",
//     solution:
//       "Implemented eye-tracking using OpenCV and MediaPipe for real-time control.",
//     tech:
//       "Python, OpenCV, MediaPipe | Computer Vision | Real-time Tracking",
//     impact:
//       "Enabled hands-free interaction with high accuracy gaze tracking.",
//   },
// };

// export default async function ProjectPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;

//   const project = projects[slug];

//   if (!project) {
//     return (
//       <main className="min-h-screen bg-black text-white flex items-center justify-center">
//         <h1 className="text-red-400 text-2xl">Project Not Found</h1>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-black text-white px-6 py-14">

//       {/* BACK BUTTON */}
//       <div className="max-w-5xl mx-auto mb-10">
//         <a
//           href="/#projects"
//           className="inline-flex items-center gap-2 px-5 py-2 rounded-full 
//           border border-cyan-400/40 bg-white/5 
//           text-cyan-300 text-sm font-medium
//           backdrop-blur-md
//           shadow-[0_0_15px_rgba(34,211,238,0.15)]
//           transition-all duration-300
//           hover:bg-cyan-400/10 
//           hover:border-cyan-300
//           hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]
//           hover:-translate-y-0.5"
//         >
//           ← Back to Projects
//         </a>
//       </div>

//       {/* MAIN CARD */}
//       <div className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 md:p-14 backdrop-blur-xl">

//         <h1 className="text-3xl md:text-5xl font-bold text-cyan-400">
//           {project.title}
//         </h1>

//         <p className="mt-6 text-gray-300 text-lg leading-8">
//           {project.desc}
//         </p>

//         <div className="grid md:grid-cols-2 gap-6 mt-10">

//           <div className="bg-black/30 border border-white/10 rounded-2xl p-6">
//             <h3 className="text-cyan-300 font-semibold mb-3">Problem</h3>
//             <p className="text-gray-300 text-sm leading-6">
//               {project.problem}
//             </p>
//           </div>

//           <div className="bg-black/30 border border-white/10 rounded-2xl p-6">
//             <h3 className="text-cyan-300 font-semibold mb-3">Solution</h3>
//             <p className="text-gray-300 text-sm leading-6">
//               {project.solution}
//             </p>
//           </div>

//         </div>

//         <div className="mt-8 bg-black/30 border border-white/10 rounded-2xl p-6">
//           <h3 className="text-cyan-300 font-semibold mb-3">Tech Stack</h3>
//           <p className="text-gray-300 text-sm leading-6">
//             {project.tech}
//           </p>
//         </div>

//         <div className="mt-6 bg-black/30 border border-white/10 rounded-2xl p-6">
//           <h3 className="text-cyan-300 font-semibold mb-3">Impact</h3>
//           <p className="text-gray-300 text-sm leading-6">
//             {project.impact}
//           </p>
//         </div>

//       </div>
//     </main>
//   );
// }






"use client";

import { motion } from "framer-motion";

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
      "AI-powered mental health analytics platform that analyzes user journal entries using NLP to detect emotional states and generate personalized mental wellness insights.",
    problem:
      "Most users lack awareness of their emotional patterns and do not have access to affordable, continuous mental health tracking tools.",
    solution:
      "Built an AI-driven journaling system that performs sentiment analysis on user inputs, visualizes mood trends, and provides chatbot-based emotional support.",
    tech:
      "React.js + Tailwind CSS, Flask (Python NLP), MongoDB, JWT Authentication, VADER/Transformers",
    impact:
      "Enhanced emotional self-awareness through AI-based sentiment analysis and continuous mood tracking system.",
  },

  shopsphere: {
    title: "ShopSphere – E-Commerce Platform",
    desc:
      "Full-stack MERN e-commerce platform with authentication, product catalog, cart system, and order management.",
    problem:
      "Small businesses lack a scalable and efficient digital platform for online sales and order management.",
    solution:
      "Built a full-stack MERN system with secure authentication, optimized APIs, and responsive UI.",
    tech: "MongoDB, Express, React, Node (MERN), JWT, REST APIs",
    impact:
      "Improved scalability and performance of e-commerce workflows.",
  },

  "movie-ticket": {
    title: "Movie Ticket Booking System",
    desc:
      "Real-time ticket booking system with dynamic seat selection and optimized backend performance.",
    problem:
      "Traditional booking systems suffer from concurrency issues.",
    solution:
      "Built real-time booking system with optimized DB queries and instant UI updates.",
    tech: "React, Node, MongoDB",
    impact: "Reduced booking latency and improved real-time allocation.",
  },

  "eye-game": {
    title: "Eye Controlled Game",
    desc:
      "Computer vision-based game using eye tracking for hands-free interaction.",
    problem: "Traditional gaming requires physical input devices.",
    solution:
      "Used OpenCV + MediaPipe for real-time gaze tracking.",
    tech: "Python, OpenCV, MediaPipe",
    impact: "Enabled hands-free interaction with high accuracy tracking.",
  },
};

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects[params.slug];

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
          className="text-sm text-cyan-300 hover:text-cyan-200 transition"
        >
          ← Back to Projects
        </a>
      </div>

      {/* MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 md:p-14 backdrop-blur-xl"
      >

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]"
        >
          {project.title}
        </motion.h1>

        {/* DESCRIPTION */}
        <p className="mt-6 text-gray-300 text-lg leading-8">
          {project.desc}
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {/* PROBLEM */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/30 border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-cyan-300 font-semibold mb-3">Problem</h3>
            <p className="text-gray-300 text-sm leading-6">
              {project.problem}
            </p>
          </motion.div>

          {/* SOLUTION */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/30 border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-cyan-300 font-semibold mb-3">Solution</h3>
            <p className="text-gray-300 text-sm leading-6">
              {project.solution}
            </p>
          </motion.div>

        </div>

        {/* TECH */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-8 bg-black/30 border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-cyan-300 font-semibold mb-3">Tech Stack</h3>
          <p className="text-gray-300 text-sm leading-6">
            {project.tech}
          </p>
        </motion.div>

        {/* IMPACT */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-6 bg-black/30 border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-cyan-300 font-semibold mb-3">Impact</h3>
          <p className="text-gray-300 text-sm leading-6">
            {project.impact}
          </p>
        </motion.div>

      </motion.div>
    </main>
  );
}