import Image from "next/image";
import { ArrowDown, MessageCircle, Code, Database, Bot } from "lucide-react";

const techChips = [
  {
    icon: Bot,
    label: "Telegram-боты",
    position: "-top-3 -right-2 sm:-right-6",
    color: "text-purple-300",
  },
  {
    icon: Code,
    label: "Веб-приложения",
    position: "top-1/3 -left-2 sm:-left-8",
    color: "text-blue-300",
  },
  {
    icon: Database,
    label: "Интеграции и API",
    position: "bottom-20 -right-2 sm:-right-7",
    color: "text-purple-300",
  },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple -top-24 -left-24"></div>
      <div className="glow-blue -bottom-24 -right-24"></div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center relative z-10">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-sm font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            Открыт к новым проектам
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
            Андрей
          </h1>
          <p className="text-2xl md:text-3xl gradient-text font-bold mb-6 inline-block">
            Fullstack-разработчик
          </p>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
            Создаю Telegram-ботов и веб-приложения, которые решают бизнес-задачи.
            Автоматизирую процессы и помогаю компаниям расти.
          </p>

          <div className="flex flex-wrap gap-4">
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

          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              Telegram-боты (aiogram)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Веб-приложения (Next.js)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              Автоматизация процессов
            </span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end min-w-0">
          <div className="relative w-[260px] sm:w-[310px] md:w-[350px] lg:w-[390px]">
            <div
              className="absolute -inset-12 bg-[radial-gradient(circle_at_50%_42%,rgba(139,92,246,0.35),transparent_65%)] blur-2xl"
              aria-hidden="true"
            ></div>
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[112%] aspect-square rounded-full border border-purple-500/20"
              aria-hidden="true"
            ></div>
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] aspect-square rounded-full border border-blue-500/10"
              aria-hidden="true"
            ></div>

            <Image
              src="/avatar.png"
              alt="Андрей — Fullstack-разработчик"
              width={864}
              height={1124}
              quality={90}
              priority
              sizes="(max-width: 640px) 260px, (max-width: 768px) 310px, (max-width: 1024px) 350px, 390px"
              className="relative z-10 w-full h-auto select-none drop-shadow-[0_24px_60px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_99%)] [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_99%)]"
            />

            {techChips.map((chip) => (
              <div
                key={chip.label}
                className={`absolute z-20 hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#11162e]/90 backdrop-blur-md border border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.25)] text-xs font-medium text-gray-200 whitespace-nowrap ${chip.position}`}
              >
                <chip.icon size={16} className={chip.color} />
                {chip.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Перейти к разделу «Обо мне»"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex items-center justify-center w-11 h-11 rounded-full ghost-btn text-purple-300 animate-bounce"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
