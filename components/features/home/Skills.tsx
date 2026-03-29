"use client";

import { Section } from "@/components/common/Section";
import { skills } from "@/constants/skills";
import { education } from "@/constants/education";
import { useEffect, useState } from "react";

export function Skills() {
  const [animate, setAnimate] = useState(false);

  // Trigger animation on page load
  useEffect(() => {
    const timeout = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Section className="py-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Skills & Education
          </h2>
          <p className="text-gray-500 mt-2">
            My technical skills and academic background
          </p>
        </div>

        {/* 2 COLUMN LAYOUT */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* ================= SKILLS ================= */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-gray-800">
              Skill Set
            </h3>

            <div className="space-y-5">
              {skills.map((skill, index) => (
                <div key={index}>

                  {/* NAME + PERCENT */}
                  <div className="flex justify-between text-sm mb-1 text-gray-700">
                    <span>{skill.name}</span>
                    <span>{skill.level || 80}%</span>
                  </div>

                  {/* PROGRESS BAR */}
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out delay-[${index * 100}ms]`}
                      style={{ width: animate ? `${skill.level || 80}%` : "0%" }}
                    />
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* ================= EDUCATION ================= */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-gray-800">
              Education
            </h3>

            <div className="space-y-6 border-l border-gray-300 pl-6">
              {education.map((item, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ease-out transform ${
                    animate ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                  } delay-[${index * 150}ms]`}
                >

                  {/* DOT */}
                  <div className="absolute -left-3 top-1 w-3 h-3 bg-blue-600 rounded-full" />

                  <p className="font-semibold text-gray-900">{item.level}</p>
                  <p className="text-gray-600">{item.school}</p>
                  <p className="text-sm text-gray-400">{item.period}</p>

                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}