// components/Footer.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaFacebookF } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10 md:gap-0">

        {/* Logo and Info */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Image
              src="/degamo.jpg" // replace with your profile picture
              alt="John Degamo"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div>
              <h1 className="text-xl font-bold">John Degamo</h1>
              <p className="text-gray-400 text-sm">MY PORTFOLIO PROJECT</p>
            </div>
          </div>
          <div className="flex gap-4 mt-2">
            <a
              href="https://github.com/chounoydev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.facebook.com/John.degamo.9"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaFacebookF size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-1">
          <h2 className="font-semibold mb-2">Quick Links</h2>
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white transition">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} John Degamo. All rights reserved.
      </div>
    </footer>
  );
}