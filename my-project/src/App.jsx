
import { useState } from "react";

const projects = [
  { name: "Portfolio Website", type: "React · Tailwind", icon: "✦", color: "from-violet-500 to-indigo-500" },
  { name: "Weather App", type: "API · React", icon: "☁", color: "from-sky-400 to-blue-600" },
  { name: "Task Manager", type: "React · UI/UX", icon: "◈", color: "from-pink-500 to-rose-500" },
];

export default function App() {
  const [active, setActive] = useState("Overview");
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#09090f] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <h1 className="text-xl font-bold tracking-tight">
          <span className="text-violet-400">✳</span> DevSpace
        </h1>
        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          {["Overview", "Projects", "About"].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={active === item ? "text-white" : "hover:text-white"}
            >
              {item}
            </button>
          ))}
        </div>
        <a href="https://github.com/" target="_blank" rel="noreferrer"
          className="rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
          GitHub ↗
        </a>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Your creative workspace
        </div>

        <h2 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Build things that
          <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
            matter.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-base leading-7 text-gray-400 md:text-lg">
          A space for ideas, experiments, and projects.
          Turning coffee-fueled ideas into digital experiences.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => {
              setActive("Projects");
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-xl bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/20"
          >
            Explore Projects ↗
          </button>
          <button onClick={() => setCount(count + 1)}
            className="rounded-xl border border-white/15 px-6 py-3 transition hover:bg-white/10">
            Click me · {count}
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["03", "Featured projects"],
            ["∞", "Ideas to explore"],
            ["100%", "Curiosity level"],
          ].map(([number, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40">
              <p className="text-3xl font-bold">{number}</p>
              <p className="mt-2 text-sm text-gray-400">{label}</p>
            </div>
          ))}
        </div>

        <section id="projects" className="mt-24">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm text-violet-400">SELECTED WORK</p>
              <h3 className="text-3xl font-bold">Featured Projects</h3>
            </div>
            <span className="text-sm text-gray-500">2026</span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.name}
                className="group rounded-2xl border border-white/10 bg-[#101019] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40">
                <div className={`mb-6 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br ${project.color} transition duration-300 group-hover:scale-[1.02]`}>
                  <span className="text-6xl text-white/90">{project.icon}</span>
                </div>
                <p className="text-xs text-violet-300">PROJECT 0{index + 1}</p>
                <h4 className="mt-2 text-xl font-semibold">{project.name}</h4>
                <p className="mt-2 text-sm text-gray-400">{project.type}</p>
                <button onClick={() => alert(`${project.name} selected!`)}
                  className="mt-5 text-sm text-white transition group-hover:text-violet-300">
                  View details ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-24 border-t border-white/10 py-8 text-center text-sm text-gray-500">
          Crafted with React & Tailwind CSS · Keep building ✦
        </footer>
      </main>
    </div>
  );
}
