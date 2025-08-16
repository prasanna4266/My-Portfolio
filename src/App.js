import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Stars } from "@react-three/drei";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="w-full bg-black text-white overflow-x-hidden scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50 flex justify-center space-x-6 py-4 border-b border-gray-700">
        {["Home", "About", "Education", "Skills", "Projects", "Contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-300 hover:text-indigo-400 transition font-medium"
            >
              {item}
            </a>
          )
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="w-full h-screen flex flex-col items-center justify-center text-center relative"
      >
        <Canvas className="absolute top-0 left-0 w-full h-full">
          <Stars radius={50} depth={50} count={3000} factor={4} fade />
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh>
              <icosahedronGeometry args={[2, 1]} />
              <meshStandardMaterial color="#6366f1" wireframe />
            </mesh>
          </Float>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <OrbitControls enableZoom={false} />
        </Canvas>
        <div className="z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Bollineni Prasanna
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-xl text-gray-300"
          >
            AI & Full-Stack Developer | MERN | Python 🚀
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 flex justify-center space-x-4"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 rounded-lg font-medium shadow-lg"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-gray-400 hover:bg-gray-800 rounded-lg font-medium"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black to-gray-900 px-6"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6 text-indigo-400"
        >
          About Me
        </motion.h2>
        <p className="max-w-2xl text-center text-gray-300 text-lg leading-relaxed">
          Passionate AI & ML Engineer with expertise in{" "}
          <span className="text-indigo-400">MERN Stack</span>,{" "}
          <span className="text-purple-400">Machine Learning</span>, and{" "}
          <span className="text-pink-400">creative web experiences</span>. I
          love merging technology with creativity to solve real-world problems.
        </p>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="w-full min-h-screen flex flex-col items-center justify-center bg-black px-6"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-10 text-purple-400"
        >
          Education
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl">
          {[
            {
              title: "B.Tech – AI & ML",
              school:
                "Kallam Haranadhreddy Institute of Technology, Guntur (2021 – 2025)",
              score: "Aggregate: 85%",
            },
            {
              title: "Intermediate (MPC)",
              school:
                "Sri Saraswathi Junior College, Ongole (2019 – 2021)",
              score: "Aggregate: 93%",
            },
            {
              title: "SSC",
              school:
                "Sri Sahajananda Public School, Petlur (2018 – 2019)",
              score: "Aggregate: 93%",
            },
          ].map((edu, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-xl border border-gray-700"
            >
              <h3 className="text-xl font-semibold text-indigo-400">
                {edu.title}
              </h3>
              <p className="text-gray-300 mt-2">{edu.school}</p>
              <p className="text-gray-400">{edu.score}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black px-6"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-10 text-pink-400"
        >
          Skills
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Python",
            "C",
            "Git",
            "GitHub",
            "VS Code",
            "Postman",
          ].map((skill, index) => (
            <span
              key={index}
              className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold shadow-lg hover:scale-110 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="w-full min-h-screen flex flex-col items-center justify-center bg-black px-6"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-10 text-indigo-400"
        >
          Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
          {[
            {
              title: "Digital Signage CMS (MERN Stack)",
              desc: "CMS for signage platforms with content upload, scheduling, admin & client panels. Features: media scheduling, display grouping, authentication.",
              link: "https://github.com/prasanna4266",
            },
            {
              title: "E-Commerce Website (MERN Stack)",
              desc: "Full-featured e-commerce site with user authentication, cart & checkout, JWT-based login, and product filtering. Built with React.js & MongoDB.",
              link: "https://github.com/prasanna4266",
            },
          ].map((proj, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-xl border border-gray-700"
            >
              <h3 className="text-xl font-semibold text-purple-400">
                {proj.title}
              </h3>
              <p className="text-gray-300 mt-2">{proj.desc}</p>
              <a
                href={proj.link}
                className="inline-block mt-4 text-indigo-400 hover:underline"
              >
                View on GitHub
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black px-6"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6 text-pink-400"
        >
          Contact Me
        </motion.h2>
        <p className="text-gray-400 mb-6 text-center max-w-md">
          Let’s collaborate! Reach out for projects, ideas, or just to say hi 👋
        </p>
        <div className="flex space-x-6">
          <a
            href="https://github.com/prasanna4266"
            className="text-gray-300 hover:text-indigo-400 text-lg"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/prasanna-bollineni-43622a2a5"
            className="text-gray-300 hover:text-indigo-400 text-lg"
          >
            LinkedIn
          </a>
          <a
            href="mailto:prasannabollineni2@gmail.com"
            className="text-gray-300 hover:text-indigo-400 text-lg"
          >
            Email
          </a>
        </div>
      </section>
    </div>
  );
}
