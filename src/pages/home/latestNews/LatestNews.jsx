"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const eventsData = [
  {
    id: 1,
    title: "Orientation Program 2025 Begins",
    image: "/assets/events1.png",
  },
  {
    id: 2,
    title: "Research Collaboration with Global Universities",
    image: "/assets/events2.png",
  },
  {
    id: 3,
    title: "Student Achievement in Tech Competition",
    image: "/assets/events3.png",
  },
  {
    id: 4,
    title: "Annual Cultural Festival Announced",
    image: "/assets/events4.png",
  },
];
const noticeData = [
  {
    id: 1,
    title: "Orientation Program 2025 Begins",
    image: "/assets/notice1.jpg",
  },
  {
    id: 2,
    title: "Research Collaboration with Global Universities",
    image: "/assets/events2.png",
  },
  {
    id: 3,
    title: "Student Achievement in Tech Competition",
    image: "/assets/events3.png",
  },
  {
    id: 4,
    title: "Annual Cultural Festival Announced",
    image: "/assets/events4.png",
  },
];

export default function LatestNews() {
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
          Latest News
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {eventsData.map((news) => (
              <Card
                key={news.id}
                className="flex flex-col md:flex-row items-center bg-white dark:bg-gray-800 border py-0 border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition"
              >
                <Image
                  src={news.image}
                  alt={news.title}
                  width={130}
                  height={100}
                  className="rounded-t-xl md:rounded-l-xl md:rounded-tr-none object-cover w-full md:w-48 h-40 md:h-full"
                />
                <CardContent className="p-5 flex flex-col justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {news.title}
                  </h2>
                  <Button variant="outline" className="w-fit">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {noticeData.map((news) => (
              <Card
                key={news.id + "-right"}
                className="flex flex-col md:flex-row items-center bg-white dark:bg-gray-800 border py-0 border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition"
              >
                <Image
                  src={news.image}
                  alt={news.title}
                  width={160}
                  height={120}
                  className="rounded-t-xl md:rounded-l-xl md:rounded-tr-none object-cover w-full md:w-48 h-40 md:h-full"
                />
                <CardContent className="p-5 flex flex-col justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {news.title}
                  </h2>
                  <Button variant="outline" className="w-fit">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
