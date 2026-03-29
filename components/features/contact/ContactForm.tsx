"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, Phone, Github, Facebook } from "lucide-react";
import { Section } from "@/components/common/Section";

// Zod schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  // ❌ Remove unused warning by prefixing with `_`
  const onSubmit = async (_data: FormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Message sent successfully!");
      form.reset();
    } catch {
      toast.error("Failed to send message.");
    }
  };

  const inputClass =
    "w-full px-3 py-2 rounded-md border text-sm bg-white text-gray-900 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <Section className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-16">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 rounded-xl overflow-hidden shadow-lg">

        {/* LEFT PANEL */}
        <div className="bg-[#0B1F3A] text-white p-10 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
            <p className="text-gray-300 mb-8">
              Have a project in mind? Let&apos;s build something amazing together.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>johndegamo45@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+63 9156061483</span>
              </div>
              <div className="flex items-center gap-3">
                <Facebook className="w-5 h-5" />
                <span>John Degamo</span>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-10">
            <a
              href="https://www.facebook.com/John.degamo.9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 rounded-full hover:bg-blue-600 transition"
            >
              <Facebook />
            </a>
            <a
              href="https://github.com/chounoydev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 rounded-full hover:bg-black transition"
            >
              <Github />
            </a>
          </div>
        </div>

        {/* RIGHT PANEL (FORM) */}
        <div className="bg-white p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h2>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Field */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <input {...field} placeholder="Full Name" className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Email Field */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <input {...field} type="email" placeholder="Email" className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Subject Field */}
            <Controller
              name="subject"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <input {...field} placeholder="Subject" className={inputClass} />
                  {fieldState.error && (
                    <p className="text-xs text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Message Field */}
            <Controller
              name="message"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="relative">
                  <textarea
                    {...field}
                    rows={5}
                    placeholder="Message"
                    className={`${inputClass} resize-none`}
                  />
                  <span className="absolute bottom-2 right-3 text-xs text-gray-400">
                    {field.value.length}/500
                  </span>
                  {fieldState.error && (
                    <p className="text-xs text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full py-2.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              {form.formState.isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}