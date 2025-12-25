import React from "react";

import { Moon, Sun, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
          <h1 className="text-xl font-bold">Taha El Bah</h1>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Hero */}
        <section className="text-center px-6 py-20 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Computer Engineering Graduate
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Software Engineer | AI & Data Enthusiast
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/cv.pdf"
              className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-lg border border-gray-400 dark:border-gray-600"
            >
              Contact Me
            </a>
          </div>
        </section>

        {/* About */}
        <section className="px-6 py-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">About Me</h3>
          <p className="text-gray-700 dark:text-gray-300">
            Fresh Computer Engineering graduate with hands-on experience in
            full‑stack development, machine learning, and data analytics.
            Passionate about building scalable software and intelligent systems.
          </p>
        </section>

        {/* Skills */}
        <section className="px-6 py-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Skills</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Programming</h4>
              <ul className="text-gray-600 dark:text-gray-300">
                <li>Python</li>
                <li>Java</li>
                <li>C/C++</li>
                <li>JavaScript</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Web & Software</h4>
              <ul className="text-gray-600 dark:text-gray-300">
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>HTML & CSS</li>
                <li>Git & GitHub</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">AI & Data</h4>
              <ul className="text-gray-600 dark:text-gray-300">
                <li>Machine Learning</li>
                <li>LSTM, Random Forest</li>
                <li>Pandas, NumPy</li>
                <li>Scikit‑learn</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="px-6 py-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Projects</h3>
          <div className="space-y-6">
            <div className="p-5 rounded-xl bg-gray-200 dark:bg-gray-800">
              <h4 className="font-semibold">AI Trading Analytics Platform</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Built ML models for financial forecasting and a real‑time
                dashboard for investment insights.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-gray-200 dark:bg-gray-800">
              <h4 className="font-semibold">Insurance Cost Prediction</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Regression‑based ML project with feature engineering and model
                optimization.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 py-20 text-center">
          <h3 className="text-2xl font-semibold mb-6">Contact</h3>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/ELBAHTaha" target="_blank"><Github /></a>
            <a href="https://www.linkedin.com/in/tahaelbah/" target="_blank"><Linkedin /></a>
            <a href="mailto:tahaelbah@gmail.com"><Mail /></a>
          </div>
        </section>

        <footer className="text-center py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Taha El Bah
        </footer>
      </div>
    </div>
  );
}
