"use client";

import Marquee from "react-fast-marquee";

export default function AdmissionMarquee() {
  return (
    <div className="bg-blue-600 text-white py-2 px-4">
      <Marquee
        gradient={false} // Remove gradient on edges
        speed={50} // Adjust scroll speed
        pauseOnHover={true} // Pause when hovered
      >
        Admission going on for Fall 2025 semester. Our programs: Bachelor of
        Arts in English Literature & Culture | Bachelor of Business
        Administration | Master of Business | Master of Business Administration
        | Master of Bank Management | Executive Master of Business
        Administration | For details please contact - 01763-030636,
        01686-265125, 01966-459818
      </Marquee>
    </div>
  );
}
