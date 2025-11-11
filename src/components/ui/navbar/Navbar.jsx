"use client";

import React, { useState } from "react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

// --- Icons ---
function CalendarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function MailIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-5.63-5.63 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MenuIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

// --- Logo Component ---
const Logo = () => (
  <div className="flex items-center space-x-2">
    <div className="w-10 h-10 bg-[#9a0007] rounded-full flex items-center justify-center text-white text-xs font-bold">
      USA
    </div>
    <div className="text-xs font-semibold text-[#9a0007] leading-none">
      <p>UNIVERSITY OF</p>
      <p>SOUTH ASIA</p>
    </div>
  </div>
);

// --- Main Navigation Links ---
const mainNavItems = [
  { title: "Home", href: "/" },
  {
    title: "About",
    href: "/about",
    subMenu: [
      { title: "About USA", href: "/about/usa" },
      { title: "History", href: "/about/history" },
      { title: "Vision & Mission", href: "/about/vision-mission" },
    ],
  },
  {
    title: "Admission Details",
    href: "/admission",
    subMenu: [
      { title: "Undergraduate", href: "/admission/undergraduate" },
      { title: "Graduate", href: "/admission/graduate" },
      { title: "International Students", href: "/admission/international" },
    ],
  },
  { title: "Academic", href: "/academic" },
  { title: "Journal", href: "/journal" },
  { title: "China Centre", href: "/chinaCentre" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b sticky top-0 z-50 bg-white shadow-sm">
      {/* 1. Top Bar */}
      <div className="bg-[#9a0007] text-white text-sm py-1">
        <div className="container mx-auto md:flex justify-between items-center px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4">
            {[
              "Directory",
              "Certificate verification",
              "Library",
              "UMIS",
              "Apply Online",
              "IQAC",
            ].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s/g, "-")}`}
                className="hover:underline"
              >
                {item}
              </Link>
            ))}
          </div>
          <Link href="/staff-login">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 ml-6 h-auto p-1 px-3"
            >
              Staff Login
            </Button>
          </Link>
        </div>
      </div>

      {/* 3. Logo + Convocation + Contact */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link href="/">
            <Logo />
          </Link>
          <Button className="bg-[#9a0007] hover:bg-[#800000] text-white text-lg font-bold px-6 py-2 shadow-lg hidden sm:block">
            Convocation
          </Button>
        </div>

        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex items-center space-x-2 text-[#9a0007]">
            <CalendarIcon className="w-8 h-8" />
            <div className="text-sm">
              <p className="font-semibold">Academic</p>
              <p>Calendar</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-[#9a0007]">
            <MailIcon className="w-8 h-8" />
            <div className="text-sm">
              <p className="font-semibold">Email Us</p>
              <a
                href="mailto:admission@southasiauni.ac.bd"
                className="hover:underline"
              >
                admission@southasiauni.ac.bd
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-[#9a0007]">
            <PhoneIcon className="w-8 h-8" />
            <div className="text-sm">
              <p className="font-semibold">Call Us</p>
              <p>
                096 140 080 08, <br className="hidden xl:block" /> +88 017 630
                306 36
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <MenuIcon className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* 4. Desktop Navigation */}
      <div className="border-t border-b hidden lg:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-4 h-12 items-center">
            {mainNavItems.map((item) => (
              <div key={item.title} className="relative group">
                <Link
                  href={item.href}
                  className={`text-base font-medium h-12 flex items-center px-3 rounded-none hover:bg-gray-100 ${
                    item.title === "Home"
                      ? "text-[#9a0007] border-b-2 border-[#9a0007]"
                      : ""
                  }`}
                >
                  {item.title}
                </Link>

                {item.subMenu && (
                  <div className="absolute left-0 top-full mt-1 w-48 bg-white shadow-lg border rounded-md opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 z-50">
                    {item.subMenu.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* 5. Mobile Menu - Optional Implementation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col space-y-1 p-4">
            {mainNavItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-gray-700 py-2 px-3 rounded hover:bg-gray-100"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
