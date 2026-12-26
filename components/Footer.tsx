import { MessageCircle, Code2, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050814] text-white py-8 px-4 border-t border-purple-500/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">
            © 2026 Андрей. Все права защищены.
          </p>

          <div className="flex gap-4">
            <a
              href="https://t.me/Jadextuh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <MessageCircle size={24} />
            </a>
            <a
              href="https://github.com/Jadextuh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Code2 size={24} />
            </a>
            <a
              href="mailto:jadextah@gmail.com"
              aria-label="Email"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
