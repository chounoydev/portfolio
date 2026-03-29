"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Mail } from "lucide-react";
import { Section } from "@/components/common/Section";
import { useEffect, useState } from "react";

export function Hero() {
  const fullName = "John R. Degamo";
  const [displayed, setDisplayed] = useState<string>("");

  // Typewriter effect
  useEffect(() => {
    if (displayed.length >= fullName.length) return;

    const timeout = setTimeout(() => {
      setDisplayed(fullName.slice(0, displayed.length + 1));
    }, 120);

    return () => clearTimeout(timeout);
  }, [displayed, fullName]);

  // Done flag
  const done = displayed.length === fullName.length;

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT COLUMN */}
        <div className="flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-4">

            {/* Typewriter Name */}
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl min-h-[1.2em]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                {displayed}
              </span>
              {!done && (
                <span className="inline-block w-[3px] h-[0.85em] ml-1 bg-foreground align-middle animate-pulse" />
              )}
            </h1>

            {/* Location + Bio */}
            <div
              className={`space-y-2 transition-all duration-700 ${
                done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <h2 className="text-xl text-muted-foreground font-medium">
                Cordova, Cebu, Philippines
              </h2>
              <p className="text-muted-foreground max-w-md">
                IT student passionate about learning new technologies and building
                functional, user-friendly applications. I enjoy exploring how systems
                work and developing practical solutions through coding projects and
                self-learning.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div
            className={`flex gap-4 flex-col lg:flex-row transition-all duration-700 delay-150 ${
              done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <a href="mailto:Johndegamo45@gmail.com">
              <Button size="lg" className="group w-full lg:w-auto">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </Button>
            </a>

            <Link href="/blog">
              <Button
                variant="outline"
                size="lg"
                className="group w-full lg:w-auto"
              >
                View My Blog
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Social Icons */}
          <div
            className={`flex items-center gap-4 text-muted-foreground transition-all duration-700 delay-300 ${
              done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <a
              href="https://github.com/chounoydev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground hover:scale-110 transition-all duration-200"
            >
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>

            <a
              href="mailto:Johndegamo45@gmail.com"
              className="hover:text-foreground hover:scale-110 transition-all duration-200"
            >
              <Mail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex justify-center items-center order-1 lg:order-2">
          <Image
            src="/degamo.jpg"
            alt="John R. Degamo"
            width={350}
            height={350}
            priority
            className="rounded-full shadow-2xl object-cover border-4 border-red-500"
          />
        </div>

      </div>
    </Section>
  );
}