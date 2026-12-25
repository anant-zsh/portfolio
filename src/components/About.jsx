import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const technologies = ["Go", "C++", "Python", "Redis", "C", "Git"];

  const cardStyle =
    "rounded-3xl  p-5 md:p-6 text-white transition-all duration-300";

  const fadeUp = {};

  return (
    <section id="about" className="scroll-mt-55 mt-32 md:mt-40 px-5 md:px-10">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-main text-7xl md:text-[5vw] text-white"
      >
        About
      </motion.h2>

      <div className="xl:grid grid-cols-3 grid-rows-3 gap-5 max-w-5xl md:mx-15 mt-2">
        {/* ABOUT */}

        <motion.div
          className={`${cardStyle} col-span-2 row-span-2 col-start-1 row-start-1`}
        >
          <div className="space-y-5 text-[18px] md:text-[18px] tracking-wider leading-7 text-white/70 font-body">
            <p className="hover:text-white">
              Hello! I'm{" "}
              <span className="text-white font-semibold">Anant Panwar</span>, a
              backend engineer passionate about building scalable systems,
              secure APIs, and reliable software.
            </p>

            <p className="hover:text-white">
              My interests revolve around backend development, distributed
              systems, databases, and performance optimization. I enjoy
              understanding how applications work under the hood.
            </p>

            <p className="hover:text-white">
              Outside of development, I actively improve my problem-solving
              skills through competitive programming while exploring modern
              backend technologies and system design.
            </p>
          </div>
        </motion.div>

        {/* TECHNOLOGIES */}
        <motion.div
          className={`${cardStyle} col-span-2 row-span-1 col-start-1 row-start-3 xl:mt-0`}
        >
          <h3 className="font-main-thin text-2xl mb-3">
            Technologies I frequently work with:
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-2">
            {technologies.map((tech) => (
              <motion.div
                key={tech}
                className="flex items-center gap-2 text-[16px] text-gray-300 font-body cursor-default hover:text-white"
              >
                <span className="text-[#7140DC] text-sm">▹</span>
                <span>{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* EDUCATION */}
        <motion.div
          className={`${cardStyle} col-span-1 row-span-1 col-start-3 row-start-1 mt-3 xl:mt-0`}
        >
          <h3 className="font-main-thin text-2xl mb-2">Education</h3>

          <div className="space-y-5">
            <div>
              <h4 className="text-md font-body font-semibold text-white">
                IIIT Delhi
              </h4>

              <p className="text-[16px] text-gray-300 font-body hover:text-white">
                B.Tech — Computer Science & Economics
              </p>
            </div>

            {/* <div>
              <h4 className="text-lg font-semibold text-white">
                APS Dhaula Kuan
              </h4>

              <p className="text-[16px] text-gray-300 font-body">
                Senior Secondary Education
              </p>
            </div> */}
          </div>
        </motion.div>

        {/* CTA */}

        <motion.div
          className={`${cardStyle} col-span-1 row-span-2 col-start-3 row-start-2 flex flex-col justify-between mt-3 xl:mt-0`}
        >
          <div>
            <h3 className="font-main-thin text-2xl mb-5">Let's Connect</h3>

            <p className="text-[18px] leading-7 text-white/70 font-body hover:text-white">
              I'm always open to collaborating on interesting backend projects,
              discussing ideas, or connecting with fellow developers.
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <motion.a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400 px-6 py-2.5 font-nav text-cyan-400"
              whileHover={{
                x: 5,
                y: -5,
                backgroundColor: "rgba(34,211,238,0)",
                boxShadow: "-5px 5px 0px rgba(34,211,238,1)",
              }}
              whileTap={{
                x: 0,
                y: 0,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
            >
              View Projects
              <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </motion.a>

            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400 px-6 py-2.5 font-nav text-cyan-400"
              whileHover={{
                x: 5,
                y: -5,
                backgroundColor: "rgba(34,211,238,0)",
                boxShadow: "-5px 5px 0px rgba(34,211,238,1)",
              }}
              whileTap={{
                x: 0,
                y: 0,
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
            >
              Contact Me
              <i className="fa-solid fa-paper-plane text-xs"></i>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
