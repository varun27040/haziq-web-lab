"use client";

import { useState } from "react";

export default function Home() {
  const [showMore, setShowMore] = useState(false);

  const skills = [
    {
      icon: "🌐",
      title: "HTML & CSS",
      text: "Building structured and responsive web pages.",
    },
    {
      icon: "⚛️",
      title: "React",
      text: "Creating reusable components and interactive interfaces.",
    },
    {
      icon: "▲",
      title: "Next.js",
      text: "Learning modern web application development.",
    },
    {
      icon: "🟢",
      title: "Node.js",
      text: "Understanding JavaScript development environments.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold tracking-tight">
            Varun<span className="text-cyan-400">.dev</span>
          </h1>

          <div className="hidden gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-400">
              About
            </a>
            <a href="#skills" className="transition hover:text-cyan-400">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-cyan-400">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-cyan-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-28 sm:py-36">
        <div className="absolute left-1/2 top-10 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-7 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            🚀 Student Developer • Learning • Building
          </div>

          <h2 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            Hello, I&apos;m
            <span className="block text-cyan-400">
              Varun Kumar.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            I&apos;m exploring the world of web development and learning how
            modern websites are designed, developed and deployed.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-xl bg-cyan-400 px-7 py-3 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              View My Work
            </a>

            <a
              href="#about"
              className="rounded-xl border border-white/15 px-7 py-3 font-semibold transition hover:-translate-y-1 hover:bg-white/10"
            >
              Explore My Journey
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              About Me
            </p>

            <h3 className="mt-4 text-4xl font-bold">
              Learning by building.
            </h3>

            <p className="mt-6 leading-8 text-slate-400">
              I believe the best way to understand technology is to experiment
              with it. This website is one of my personal projects where I am
              learning modern web development step by step.
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              I am currently exploring React, Next.js, JavaScript, responsive
              design, animations and the process of deploying websites to the
              internet.
            </p>

            <button
              onClick={() => setShowMore(!showMore)}
              className="mt-7 rounded-xl border border-cyan-400/30 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
            >
              {showMore ? "Show Less" : "Read More"}
            </button>

            {showMore && (
              <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-slate-400">
                My goal is to keep improving my programming skills by creating
                real projects instead of only studying theory. Every project
                gives me an opportunity to learn something new.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <div className="text-6xl">💻</div>

            <h4 className="mt-6 text-2xl font-bold">
              Current Focus
            </h4>

            <div className="mt-6 space-y-4">
              {[
                "Responsive web design",
                "React components",
                "Next.js applications",
                "JavaScript interactions",
                "Git & GitHub",
                "Web deployment",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <span className="text-cyan-400">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-white/[0.02] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Technologies
          </p>

          <h3 className="mt-4 text-4xl font-bold">
            What I&apos;m learning
          </h3>

          <p className="mt-4 max-w-2xl text-slate-400">
            A few technologies I am experimenting with while developing my
            programming and web-development skills.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div className="text-4xl transition duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>

                <h4 className="mt-6 text-xl font-bold">
                  {skill.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {skill.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Projects
          </p>

          <h3 className="mt-4 text-4xl font-bold">
            Things I&apos;m building
          </h3>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-cyan-400/30">
              <div className="flex items-center justify-between">
                <span className="text-4xl">🌐</span>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                  Active
                </span>
              </div>

              <h4 className="mt-7 text-2xl font-bold">
                Personal Web Lab
              </h4>

              <p className="mt-4 leading-7 text-slate-400">
                A learning project created with Next.js to experiment with
                responsive layouts, React components and interactive features.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  Next.js
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  React
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  Tailwind
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-cyan-400/30">
              <div className="flex items-center justify-between">
                <span className="text-4xl">🧪</span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
                  Learning
                </span>
              </div>

              <h4 className="mt-7 text-2xl font-bold">
                Future Experiments
              </h4>

              <p className="mt-4 leading-7 text-slate-400">
                A collection of future experiments where I can test new ideas,
                animations, APIs and different approaches to web development.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  JavaScript
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  APIs
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                  UI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.04] p-10 text-center sm:p-16">
          <div className="text-5xl">⚡</div>

          <h3 className="mt-6 text-3xl font-bold">
            Interactive Web Experiment
          </h3>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            This section demonstrates React state and client-side interaction.
            Try the button below.
          </p>

          <button
            onClick={() => alert("Hello from Varun's Web Lab! 🚀")}
            className="mt-8 rounded-xl bg-white px-7 py-3 font-semibold text-slate-950 transition hover:scale-105"
          >
            Run Experiment
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Contact
          </p>

          <h3 className="mt-4 text-4xl font-bold">
            Thanks for visiting.
          </h3>

          <p className="mt-6 leading-8 text-slate-400">
            This website represents my journey into web development. I am still
            learning, experimenting and building new things.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 text-center">
        <p className="font-semibold">
          Varun Kumar
        </p>

        <p className="mt-2 text-sm text-slate-500">
          My first web project • Built with Next.js
        </p>

        <p className="mt-4 text-xs text-slate-600">
          © 2026 Varun Kumar. Learning never stops.
        </p>
      </footer>
    </main>
  );
}