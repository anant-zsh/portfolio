import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const nav = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    // { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
    //{ name: "Socials", href: "#socials" },
  ];

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-full">

      {/* Navbar */}
      <div className="flex items-center justify-between bg-[rgb(33,3,64)]/0 py-3">

        {/* Logo */}
        <a href="#home">
          <img
            src="logo.png"
            alt="logo"
            className="h-10 w-10 rounded-full"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.name} className="group relative">
                <a
                  href={item.href}
                  className="font-nav text-[15px] rounded-full bg-[rgb(33,3,64)] px-4 py-2 text-gray-200 transition-colors duration-300 group-hover:text-cyan-400"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Resume Button */}
        <motion.a
          href="https://drive.google.com/file/d/1XFBI4JihLz1DSdxSU17njRT7FJWBPJpn/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-cyan-400 px-5 py-2 font-nav text-cyan-400"
          initial={{
            x: 0,
            y: 0,
            boxShadow: "0px 0px 0px 0px rgba(34,211,238,0)",
          }}
          whileHover={{
            x: 4,
            y: -4,
            backgroundColor: "rgba(34,211,238,0)",
            boxShadow: "-4px 4px 0px rgba(34,211,238,1)",
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          Resume
          <i className="fa-solid fa-download text-xs" />
        </motion.a>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setOpenMenu(!openMenu)}
          className="relative h-8 w-8 md:hidden text-white"
        >
          <motion.i
            className="fa-solid fa-bars absolute left-0 top-0 text-xl"
            animate={{
              opacity: openMenu ? 0 : 1,
              rotate: openMenu ? 90 : 0,
            }}
            transition={{ duration: 0.25 }}
          />

          <motion.i
            className="fa-solid fa-xmark absolute left-0 top-0 text-xl"
            animate={{
              opacity: openMenu ? 1 : 0,
              rotate: openMenu ? 0 : -90,
            }}
            transition={{ duration: 0.25 }}
          />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {openMenu && (
          <>
            {/* Backdrop */}
            <motion.div
              onClick={() => setOpenMenu(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="fixed right-0 top-20 h-[calc(100vh-6rem)] w-72 rounded-l-3xl border-l border-white/10 bg-[#111111]/95 backdrop-blur-xl p-8 md:hidden"
            >
              <ul className="flex flex-col gap-8">
                {nav.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpenMenu(false)}
                      className="font-nav text-xl text-gray-300 transition hover:text-cyan-400"
                    >
                      {item.name}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile Resume Button */}
              <motion.a
                href="/resume.pdf"
                className="mt-12 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400 px-5 py-3 font-nav text-cyan-400"
                whileHover={{
                  x: 4,
                  y: -4,
                  backgroundColor: "rgba(34,211,238,.08)",
                  boxShadow: "-4px 4px 0px rgba(34,211,238,1)",
                }}
                transition={{
                  duration: 0.2,
                }}
              >
                Resume
                <i className="fa-solid fa-download text-xs" />
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
