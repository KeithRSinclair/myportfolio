import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import HeroAvatar from "./HeroAvatar";
import { useNavigate } from "react-router-dom";

export default function Home({ isActive }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  const firstName = "Keith";
  const lastName = "Sinclair";
  const tagline = "Creative 3D Developer";

  const renderLetters = (name, key) =>
    name.split("").map((letter, index) => (
      <span
        key={`${key}-${index}`}
        className={`name-animation name-animation-${key} inline-block opacity-0`}
      >
        {letter}
      </span>
    ));

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".name-animation",
        { x: -100, opacity: 0, rotate: -10 },
        {
          x: 0,
          opacity: 1,
          rotate: 0,
          ease: "elastic.out(1, 0.3)",
          duration: 1.5,
          transformOrigin: "left top",
          stagger: {
            each: 0.075,
            from: "start",
          },
        },
      ).fromTo(
        ".job-title, .contact-btn",
        { y: 30, opacity: 0, scale: 1.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "elastic.out(1, 0.3)",
          scale: 1,
          clearProps: "transform",
        },
        "-=0.8",
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={sectionRef}
      className={`${isActive ? "" : "hidden"} min-h-fit bg-slate-950 text-slate-100 py-8 md:py-12 relative overflow-hidden`}
    >
      {/* Subtle background ambient glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="mb-4 text-center">
          <div className="flex flex-col items-center">
            <h1 className="font-extrabold leading-none tracking-tight">
              {/* Mobile Heading */}
              <div className="md:hidden text-5xl text-center">
                <span className="text-slate-400">
                  {renderLetters(firstName, "first")}
                </span>{" "}
                <span className="text-slate-600">
                  {renderLetters(lastName, "last")}
                </span>
              </div>

              {/* Desktop Heading */}
              <div className="hidden md:block text-[clamp(3rem,6vw,5.5rem)] text-center">
                <span className="inline-block text-slate-400 mr-4">
                  {renderLetters(firstName, "first")}
                </span>
                <span className="inline-block text-slate-600">
                  {renderLetters(lastName, "last")}
                </span>
              </div>
            </h1>

            <span
              className="job-title mt-4 text-lg sm:text-xl md:text-2xl font-black uppercase tracking-[0.2em] opacity-0"
              style={{
                background: "linear-gradient(90deg,#38bdf8,#a855f7,#f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {tagline}
            </span>
          </div>
        </div>

        <div className="mt-2 flex flex-col items-center">
          <div className="w-full flex justify-center">
            <HeroAvatar isActive={isActive} />
          </div>

          <button
            onClick={() => navigate("/contact")}
            className="contact-btn opacity-0 mt-4 z-50 px-8 py-3 rounded-xl font-semibold text-black hover:scale-110"
            style={{
              background:
                "linear-gradient(90deg, rgb(56, 189, 248), rgb(168, 85, 247), rgb(244, 114, 182))",
            }}
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
