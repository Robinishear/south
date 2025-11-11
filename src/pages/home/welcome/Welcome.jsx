"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Welcome() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full"
      >
        <Card className=" backdrop-blur-md border shadow-xl rounded-2xl">
          <CardContent className="p-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              Welcome to University of South Asia
            </h1>
            <p className="text-base md:text-lg leading-relaxed">
              University of South Asia is the University for Generation
              Bangladesh who aspires for an inclusive Bangladesh. It s the only
              private university that connects all the dots and let your network
              that you build here take care of your career.
            </p>
            <p className="text-base md:text-lg leading-relaxed mt-4">
              For its outstanding central location in Amin Bazar, Savar, Dhaka,
              the University attracts students and staff from various
              backgrounds through its reputation and commitment to innovation
              and excellence in all activities. The campus offers an idyllic
              environment for an academic institution.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
