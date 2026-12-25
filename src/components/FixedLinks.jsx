import React from "react";
import { motion } from "framer-motion";

const socials = [
  {
    icon: "fa-brands fa-linkedin-in",
    href: "https://www.linkedin.com/in/anant-panwar-618548378/",
  },
  {
    icon: "fa-brands fa-github",
    href: "https://github.com/anant-zsh/",
  },
  {
    icon: "fa-brands fa-x-twitter",
    href: "https://x.com/anant_zsh/",
  },
  {
    icon: "fa-brands fa-instagram",
    href: "https://instagram.com/anant.zsh/",
  },
];

const FixedLinks = () => {
  return (
    <div className="md:block hidden">
      {/* Left Side */}
      <div className="fixed bottom-0 left-12 flex flex-col justify-between items-center gap-5">
        <ul className="flex flex-col justify-between items-center gap-5">
          {socials.map((social) => (
            <li key={social.href}>
              <motion.a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -4,
                  scale: 1.15,
                  rotate: 360,
                  color: "#22d3ee",
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="inline-block text-xl text-[hsl(0,0%,90%)]"
              >
                <i className={social.icon}></i>
              </motion.a>
            </li>
          ))}
        </ul>

        <div className="h-[15vh] w-[1px] bg-[hsl(0,0%,90%)]" />
      </div>

      {/* Right Side */}
      <div className="fixed bottom-0 right-12 flex flex-col gap-60 justify-between items-center">
        <div className="rotate-90 w-[30px]">
          <motion.a
            href="mailto:anantpanwar2006@gmail.com"
            whileHover={{
              y: -3,
              color: "#22d3ee",
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className="text-sm tracking-widest font-nav text-[hsl(0,0%,90%)]"
          >
            anantpanwar2006@gmail.com
          </motion.a>
        </div>

        <div className="h-[15vh] w-[1px] bg-[hsl(0,0%,90%)]" />
      </div>
    </div>
  );
};

export default FixedLinks;
