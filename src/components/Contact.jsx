import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    // TODO: Send form

    setTimeout(() => {
      setIsSubmitting(false);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  const inputStyle = `
    w-full
    rounded-xl
    border
    border-white/10
    bg-[#171717]/60
    px-5
    py-4
    text-white
    font-body
    placeholder:text-gray-500
    outline-none
    transition-all
    duration-300
    focus:border-cyan-400
    focus:bg-[#1b1b1b]
  `;

  return (
    <section id="contact" className="mt-40 md:mt-60 px-5 md:px-10 scroll-mt-28">
      {/* Heading */}

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-main text-6xl md:text-[5vw] text-white"
      >
        Contact
      </motion.h2>

      <div className="mt-2 max-w-7xl">
        {/* LEFT PANEL */}

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="
            rounded-2xl
            p-8
            h-fit
          "
        >
          <p className="font-nav tracking-widest uppercase text-cyan-400 text-sm">
            Get In Touch
          </p>

          <h3 className="mt-4 font-main-semibold text-4xl text-white leading-tight">
            Let's build
            <br />
            something together.
          </h3>

          <p className="mt-6 text-gray-300 font-body leading-8">
            I'm always interested in discussing backend engineering, distributed
            systems, open-source, or new opportunities. Whether you have a
            project, a question, or simply want to connect, I'd love to hear
            from you.
          </p>

          <motion.div
  initial={{ opacity: 0, y: 15 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
  className="mt-14 flex items-center justify-between"
>
  {/* Left Side */}

  <motion.div
    animate={{
      x: [0, -10, 0],
      rotate: [0, -3, 0],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="flex items-center gap-4"
  >
    <svg
      width="130"
      height="80"
      viewBox="0 0 130 80"
      fill="none"
    >
      <path
        d="M125 12 C82 8 58 25 48 50 C42 65 22 66 8 58"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M16 50 L7 58 L18 66"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    <div>
      <p className="font-main-semibold text-2xl text-white">
        Everything you need is over there.
      </p>

      <p className="mt-2 max-w-[180px] font-body leading-7 text-gray-300">
        Follow my socials.
      </p>
    </div>
  </motion.div>

  {/* Right Side */}

  <motion.div
    animate={{
      x: [0, 10, 0],
      rotate: [0, 3, 0],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 0.3,
    }}
    className="flex items-center gap-4"
  >
    <div className="text-right">
      <p className="font-main-semibold text-2xl text-white">
        Wanna conect?
      </p>

      <p className="mt-2 max-w-[180px] font-body leading-7 text-gray-300">
        It's always available up there.
      </p>
    </div>

    <svg
      width="130"
      height="80"
      viewBox="0 0 130 80"
      fill="none"
    >
      <path
        d="M5 58 C48 66 72 65 82 50 C92 25 112 8 125 12"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M115 6 L125 12 L117 22"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
