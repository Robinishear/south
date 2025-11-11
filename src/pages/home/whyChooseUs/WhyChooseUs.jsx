"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10"
      >
        {/* Left Side: Image */}
        <div className="md:w-1/2 w-full flex justify-center">
          <Image
            src="/images/why-choose-us.jpg"
            alt="University of South Asia Campus"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg object-cover w-full h-auto"
          />
        </div>

        {/* Right Side: Content */}
        <div className="md:w-1/2 w-full">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-2xl">
            <CardContent className="p-8 text-gray-800 dark:text-gray-200">
              <h1 className="text-3xl md:text-4xl font-bold mb-6">
                We provide quality education
              </h1>

              <div className="space-y-3 text-base leading-relaxed">
                <p>
                  Since its inception in 2003, in the last twenty years,
                  University of South Asia has developed into a three thousand
                  strong student community.
                </p>
                <p>
                  Over one hundred faculty members and a modern campus in Amin
                  Bazar. University of South Asia is the University that aspires
                  for an inclusive Bangladesh.
                </p>
                <p>
                  It s the only university that connects all the dots and lets
                  your network that you build here take care of your career.
                </p>
                <p>
                  For its outstanding central location in Amin Bazar, Savar,
                  Dhaka 1348. Course contents are approved by authorized bodies.
                </p>

                <ul className="list-disc pl-5 space-y-1">
                  <li>Unlimited Practice Exam</li>
                  <li>We use up-to-date course content</li>
                  <li>Engagement with the community</li>
                  <li>Connectivity with larger networks</li>
                  <li>Communication with key stakeholders</li>
                  <li>
                    Career that transforms and transcends the limits of
                    individuals
                  </li>
                  <li>Library</li>
                  <li>Scholarship</li>
                  <li>Group Study</li>
                  <li>Lab Practice</li>
                  <li>Mentoring</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  );
}
