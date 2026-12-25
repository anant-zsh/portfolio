// import React from "react";
// import { motion } from "framer-motion";

// const cardVariants = {
//   rest: {
//     y: 0,
//   },
//   hover: {
//     y: -8,
//     transition: {
//       duration: 0.3,
//       ease: "easeOut",
//     },
//   },
// };

// const imageVariants = {
//   rest: {
//     scale: 1,
//   },
//   hover: {
//     scale: 1.05,
//     transition: {
//       duration: 0.45,
//       ease: "easeOut",
//     },
//   },
// };

// const overlayVariants = {
//   rest: {
//     backgroundColor: "rgba(33,3,64,.30)",
//   },
//   hover: {
//     backgroundColor: "rgba(33,3,64,.80)",
//     transition: {
//       duration: 0.3,
//     },
//   },
// };

// const revealVariants = {
//   rest: {
//     opacity: 0,
//     y: 20,
//   },
//   hover: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       delay: 0.08,
//       duration: 0.3,
//       ease: "easeOut",
//     },
//   },
// };

// const Projects = () => {
//   const projects = [
//     {
//       title: "In-Memory Database",
//       description:
//         "Developed an in-memory key-value database with support for persistence, concurrent clients, and efficient data retrieval. The project focuses on fast access, reliable storage, and handling multiple requests at the same time.",
//       tech: ["Go", "TCP Sockets", "Goroutines", "File I/O"],
//       image: "/projectpreview/p4.png",
//       demo: "#",
//       github: "#",
//     },
//     {
//       title: "Distributed File Storage",
//       description:
//         "Designed a distributed storage system that splits files into chunks and stores them across multiple nodes. It supports replication and recovery, allowing files to remain available even when individual nodes become unavailable.",
//       tech: ["Go", "gRPC", "Docker", "Redis"],
//       image: "/projectpreview/p5.png",
//       demo: "#",
//       github: "#",
//     },
//     {
//       title: "MLOps Platform",
//       description:
//         "Built a platform to automate the machine learning workflow from training to deployment. It handles versioning, experiment tracking, and model serving, making it easier to train, test, and deploy models without repeating manual steps.",
//       tech: ["Python", "Docker", "Kubernetes", "MLflow"],
//       image: "/projectpreview/p6.png",
//       demo: "#",
//       github: "#",
//     },
//   ];

//   return (
//     <section
//       id="projects"
//       className="mt-36 md:mt-60 px-5 md:px-10 scroll-mt-28"
//     >
//       <motion.h2
//         initial={{ opacity: 0, y: 12 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.5 }}
//         className="font-main text-6xl md:text-[5vw] text-white"
//       >
//         Projects
//       </motion.h2>

//       <div className="grid lg:grid-cols-3 gap-5 mt-10">
//         {projects.map((project) => (
//           <motion.div
//             key={project.title}
//             variants={cardVariants}
//             initial="rest"
//             animate="rest"
//             whileHover="hover"
//             className="relative h-[450px] overflow-hidden rounded-2xl cursor-pointer"
//           >
//             {/* Background */}

//             <motion.img
//               variants={imageVariants}
//               src={project.image}
//               alt={project.title}
//               className="absolute inset-0 h-full w-full object-cover"
//             />

//             {/* Overlay */}

//             <motion.div
//               variants={overlayVariants}
//               className="absolute inset-0"
//             />

//              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

//             {/* Card Content */}

//             <div className="absolute inset-0 p-7 flex flex-col justify-between">
//               {/* Top Content (Part 2) */}

//               <div>
//                 {/* Title & Tech */}

//                 <motion.div>
//                   <h3 className="font-main-semibold text-3xl text-white">
//                     {project.title}
//                   </h3>

//                   <p className="mt-3 text-sm text-gray-300 font-nav">
//                     {project.tech.join(" • ")}
//                   </p>
//                 </motion.div>

//                 {/* Description */}

//                 <motion.div variants={revealVariants} className="mt-8">
//                   <p className="font-body text-[16px] leading-7 text-gray-300">
//                     {project.description}
//                   </p>
//                 </motion.div>
//               </div>

//               {/* Bottom Buttons */}

//               <motion.div variants={revealVariants} className="flex gap-4">
//                 <motion.a
//                   href={project.demo}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{
//                     x: 4,
//                     y: -4,
//                     backgroundColor: "rgba(34,211,238,.08)",
//                     boxShadow: "-4px 4px 0px rgba(34,211,238,1)",
//                   }}
//                   whileTap={{
//                     x: 0,
//                     y: 0,
//                   }}
//                   transition={{
//                     duration: 0.2,
//                   }}
//                   className="inline-flex items-center gap-2 rounded-full border border-cyan-400 px-5 py-2 font-nav text-cyan-400"
//                 >
//                   Demo
//                   <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
//                 </motion.a>

//                 <motion.a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{
//                     x: 4,
//                     y: -4,
//                     backgroundColor: "rgba(34,211,238,.08)",
//                     boxShadow: "-4px 4px 0px rgba(34,211,238,1)",
//                   }}
//                   whileTap={{
//                     x: 0,
//                     y: 0,
//                   }}
//                   transition={{
//                     duration: 0.2,
//                   }}
//                   className="inline-flex items-center gap-2 rounded-full border border-cyan-400 px-5 py-2 font-nav text-cyan-400"
//                 >
//                   Code
//                   <i className="fa-brands fa-github" />
//                 </motion.a>
//               </motion.div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;


import React from "react";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section
      id="projects"
      className="mt-36 md:mt-60 px-5 md:px-10 scroll-mt-28"
    >
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-main text-6xl md:text-[5vw] text-white"
      >
        Projects
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-10 flex flex-col items-start gap-6"
      >
        <p className="font-body text-base md:text-lg text-gray-300 leading-7">
          Interested in what I've been building?
          Explore my projects, experiments, and code
          on GitHub.
        </p>

        <motion.a
          href="https://github.com/anant-zsh/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            x: 4,
            y: -4,
            backgroundColor: "rgba(34,211,238,.08)",
            boxShadow: "-4px 4px 0px rgba(34,211,238,1)",
          }}
          whileTap={{
            x: 0,
            y: 0,
          }}
          transition={{ duration: 0.2 }}
          className="inline-flex items-center gap-3 rounded-full border border-cyan-400 px-7 py-3 font-nav text-cyan-400"
        >
          Explore My GitHub
          <i className="fa-brands fa-github text-lg" />
          <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Projects;