"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Facebook, Download, Code, Smartphone, Palette, Users } from "lucide-react";

export function AboutHero() {
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-16">
      <div className="max-w-7xl w-full grid lg:grid-cols-3 gap-10">

        {/* LEFT PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center">

          <Image
            src="/degamo.jpg"
            alt="John R. Degamo"
            width={180}
            height={180}
            className="rounded-xl object-cover"
            priority
          />

          <h2 className="text-2xl font-bold mt-4">John R. Degamo</h2>
          <p className="text-gray-500 text-sm">FullStack Developer</p>

          {/* SOCIAL LINKS */}
          <div className="flex gap-4 mt-4">
            <Link
              href="https://www.facebook.com/John.degamo.9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition"
            >
              <Facebook size={18} />
              <span className="sr-only">Facebook</span>
            </Link>

            <Link
              href="https://github.com/chounoydev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition"
            >
              <Github size={18} />
              <span className="sr-only">GitHub</span>
            </Link>
          </div>

          {/* CONTACT INFO */}
          <div className="w-full mt-8 space-y-4 text-left text-sm">
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="font-medium">+63 915 606 1483</p>
            </div>

            <div>
              <p className="text-gray-400">Email</p>
              <p className="font-medium">johndegamo45@gmail.com</p>
            </div>

            <div>
              <p className="text-gray-400">Location</p>
              <p className="font-medium">Cebu, Philippines</p>
            </div>
          </div>

          {/* DOWNLOAD RESUME */}
          <Link
            href="/resume.jpg"
            download
            className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Download size={18} />
            Download Resume
          </Link>

          {/* VIEW BLOG BUTTON */}
          <Link
            href="/blog"
            className="mt-3 w-full border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            View Blog
          </Link>

        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-10">

          {/* ABOUT */}
          <div>
            <h1 className="text-4xl font-bold mb-4">ABOUT ME</h1>
            <div className="w-32 h-1 bg-orange-500 mb-6"></div>
            <p className="text-gray-600 leading-relaxed">
              Hello there! I&apos;m thrilled to welcome you to my portfolio. I am a
              passionate and versatile full-stack developer with a keen interest
              in exploring the latest technologies. My journey in the world of
              web development has been exciting, and I constantly strive to
              improve my skills and build modern applications.
            </p>
          </div>

          {/* WHAT I DO */}
          <div className="mt-10">
            <h2 className="text-3xl font-semibold mb-6">What I do!</h2>
            <div className="grid md:grid-cols-2 gap-6">

              {/* WEB DEVELOPMENT */}
              <div className="bg-orange-100 rounded-xl p-6 flex gap-4">
                <Code className="text-orange-500 w-8 h-8 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Web Development</h3>
                  <p className="text-sm text-gray-600">
                    I build fast and scalable websites using modern technologies
                    like React, Next.js, and Tailwind CSS.
                  </p>
                </div>
              </div>

              {/* APP DEVELOPMENT */}
              <div className="bg-gray-100 rounded-xl p-6 flex gap-4">
                <Smartphone className="text-orange-500 w-8 h-8 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">App Development</h3>
                  <p className="text-sm text-gray-600">
                    Creating user-friendly applications focused on performance,
                    usability, and modern design.
                  </p>
                </div>
              </div>

              {/* UI/UX DESIGN */}
              <div className="bg-gray-100 rounded-xl p-6 flex gap-4">
                <Palette className="text-orange-500 w-8 h-8 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">UI/UX Design</h3>
                  <p className="text-sm text-gray-600">
                    Designing intuitive and visually appealing interfaces for
                    better user experience.
                  </p>
                </div>
              </div>

              {/* MENTORSHIP */}
              <div className="bg-orange-100 rounded-xl p-6 flex gap-4">
                <Users className="text-orange-500 w-8 h-8 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Mentorship</h3>
                  <p className="text-sm text-gray-600">
                    I enjoy sharing knowledge and helping others grow in their
                    journey in technology and development.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}