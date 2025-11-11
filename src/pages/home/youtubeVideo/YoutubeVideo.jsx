"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function YouTubeVideo() {
  const videos = [
    "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "https://www.youtube.com/embed/ysz5S6PUM-U",
    "https://www.youtube.com/embed/lTTajzrSkCw",
    "https://www.youtube.com/embed/ScMzIvxBSi4",
    "https://www.youtube.com/embed/3JZ_D3ELwOQ",
    "https://www.youtube.com/embed/aqz-KE-bpKQ",
    "https://www.youtube.com/embed/tgbNymZ7vqY",
    "https://www.youtube.com/embed/9bZkp7q19f0",
    "https://www.youtube.com/embed/eVTXPUF4Oz4",
    "https://www.youtube.com/embed/Zi_XLOBDo_Y",
    "https://www.youtube.com/embed/fJ9rUzIMcZQ",
    "https://www.youtube.com/embed/hTWKbfoikeg",
    "https://www.youtube.com/embed/2Vv-BfVoq4g",
    "https://www.youtube.com/embed/FTQbiNvZqaY",
    "https://www.youtube.com/embed/kXYiU_JCYtU",
    "https://www.youtube.com/embed/OPf0YbXqDm0",
    "https://www.youtube.com/embed/L_jWHffIx5E",
    "https://www.youtube.com/embed/rYEDA3JcQqw",
  ];

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
          YouTube Videos
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((url, index) => (
            <Card
              key={index}
              className="overflow-hidden border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition"
            >
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  <iframe
                    src={url}
                    title={`YouTube video ${index + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-lg"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
