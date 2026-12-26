import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden grid-bg">
      <div className="glow-purple -top-20 -left-20"></div>
      <div className="glow-blue -bottom-20 -right-20"></div>

      <div className="max-w-xl mx-auto text-center relative z-10">
        <p className="text-8xl md:text-9xl font-bold gradient-text mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Страница не найдена
        </h1>
        <p className="text-lg text-gray-400 mb-10">
          Возможно, ссылка устарела или в адресе есть опечатка. Давайте вернёмся
          к моим работам.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 gradient-btn text-white rounded-lg font-medium flex items-center gap-2"
          >
            <Home size={20} />
            На главную
          </Link>
          <Link
            href="/#portfolio"
            className="px-6 py-3 ghost-btn text-gray-300 rounded-lg font-medium flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            К портфолио
          </Link>
        </div>
      </div>
    </main>
  );
}
