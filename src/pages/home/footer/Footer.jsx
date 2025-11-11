"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Facebook, Twitter, Youtube, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Left Column - Logo */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/images/logo.png"
              alt="University of South Asia Logo"
              width={120}
              height={120}
              className="mb-4"
            />
            <h2 className="text-xl font-semibold text-white">
              University of South Asia
            </h2>
            <p className="text-sm mt-2 text-gray-400">
              Empowering Generation Bangladesh through quality education.
            </p>
          </div>

          {/* Middle Column - Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>
            <p className="text-sm leading-relaxed">
              096 140 080 08, +88 017 630 306 36, <br />
              +88 016 862 651 25, +88 019 664 598 18
            </p>
            <p className="text-sm mt-2 leading-relaxed">
              Permanent Campus - Amin Bazar, Savar, <br />
              Dhaka -1348, Bangladesh
            </p>
            <p className="text-sm mt-2 leading-relaxed">
              admission@southasiauni.ac.bd <br />
              admissionroom@gmail.com
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                className="hover:text-blue-500 transition"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="hover:text-sky-400 transition"
              >
                <Twitter size={20} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="hover:text-blue-400 transition"
              >
                <Linkedin size={20} />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                className="hover:text-pink-500 transition"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                className="hover:text-red-500 transition"
              >
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          {/* Right Column - Google Map */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Find Us</h3>
            <Card className="overflow-hidden border-none">
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.826099974631!2d90.3178314745819!3d23.754905889126983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c105839b9a53%3A0x1ef8b486c238cf3c!2sUniversity%20of%20South%20Asia%20(Amin%20Bazar%20Campus)!5e0!3m2!1sen!2sbd!4v1709862050210!5m2!1sen!2sbd"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} University of South Asia. All Rights
          Reserved.
        </div>
      </motion.div>
    </footer>
  );
}
