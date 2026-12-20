import { ArrowDown, MessageCircle, Code, Database, Bot } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple -top-20 -left-20"></div>
      <div className="glow-blue -bottom-20 -right-20"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Андрей
          </h1>
          <p className="text-2xl gradient-text font-semibold mb-6">
            Fullstack-разработчик
          </p>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Создаю Telegram-ботов и веб-приложения, которые решают бизнес-задачи.
            Автоматизирую процессы и помогаю компаниям расти.
          </p>
          <div className="flex gap-4">
            <a
              href="#portfolio"
              className="px-6 py-3 gradient-btn text-white rounded-lg font-medium"
            >
              Смотреть работы
            </a>
            <a
              href="#contact"
              className="px-6 py-3 ghost-btn text-gray-300 rounded-lg font-medium flex items-center gap-2"
            >
              <MessageCircle size={20} />
              Связаться
            </a>
          </div>
        </div>

        <div className="flex justify-center relative">
          {/* Большая иконка робота в центре */}
          <div className="relative">
            {/* Внешнее свечение */}
            <div className="absolute inset-0 blur-3xl bg-purple-500/30 rounded-full animate-pulse"></div>
            
            {/* Иконка робота */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              <Bot
                className="text-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]"
                size={200}
                strokeWidth={1.5}
              />
            </div>

            {/* Плавающие иконки вокруг */}
            <div className="absolute top-0 right-0 md:right-10 ghost-btn p-3 rounded-lg shadow-lg">
              <Code className="text-purple-400" size={24} />
            </div>
            <div className="absolute bottom-10 left-0 md:left-10 ghost-btn p-3 rounded-lg shadow-lg">
              <Database className="text-blue-400" size={24} />
            </div>
            <div className="absolute top-1/2 -right-4 md:right-0 ghost-btn p-3 rounded-lg shadow-lg">
              <Bot className="text-purple-400" size={24} />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown size={32} className="text-purple-400" />
      </a>
    </section>
  );
}