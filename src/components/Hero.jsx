import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center px-6 sm:px-10 lg:px-20">
      <div className="max-w-4xl">
        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-nav text-cyan-400 text-sm md:text-[15px] tracking-wide"
        >
          Hey there, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-2 text-[clamp(3rem,7vw,5.8rem)] font-main font-bold leading-none text-white"
        >
          Anant Panwar
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-3 text-[clamp(1.8rem,4.5vw,3.7rem)] font-main font-bold leading-tight bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent"
        >
          Building backend systems.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-4 max-w-xl text-base md:text-[17px] text-gray-300 leading-7 font-body"
        >
          I'm a backend engineer specializing in{" "}
          <span className="text-cyan-300 font-extrabold">
            Go, C++, Python
          </span>{" "}
          and{" "}
          <span className="text-cyan-300 font-extrabold">
            distributed systems.
          </span>{" "}
          I enjoy designing scalable architectures, building secure APIs,
          optimizing databases, and writing clean, maintainable code.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <motion.a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400 px-6 py-2.5 font-nav font-medium text-cyan-400 cursor-pointer"
            initial={{
              x: 0,
              y: 0,
              boxShadow: "0px 0px 0px 0px rgba(34,211,238,0)",
            }}
            whileHover={{
              x: 5,
              y: -5,
              backgroundColor: "rgba(34,211,238,0)",
              boxShadow: "-5px 5px 0px 0px rgba(34,211,238,1)",
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
          >
            Explore Projects
            <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
