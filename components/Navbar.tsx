"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Обо мне", href: "#about" },
    { name: "Портфолио", href: "#portfolio" },
    { name: "Как я работаю", href: "#how-i-work" },
    { name: "Услуги", href: "#services" },
    { name: "Контакты", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#0a0e27]/90 backdrop-blur-md border-b border-purple-500/20 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex items-center gap-2.5 text-xl font-bold text-white">
            <Image
              src="/avatar-icon.png"
              alt=""
              width={32}
              height={32}
              priority
              className="rounded-full ring-2 ring-purple-500/40"
            />
            Андрей
          </a>

          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300"
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-300 hover:text-purple-400"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
