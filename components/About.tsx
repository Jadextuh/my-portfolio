import { Code, Database, Globe, Bot, Server, Zap, Layers } from "lucide-react";

const skills = [
  { icon: Code, name: "Python", color: "text-orange-400" },
  { icon: Code, name: "JavaScript", color: "text-yellow-400" },
  { icon: Code, name: "TypeScript", color: "text-blue-400" },
  { icon: Globe, name: "Next.js", color: "text-gray-300" },
  { icon: Globe, name: "React", color: "text-cyan-400" },
  { icon: Layers, name: "Tailwind CSS", color: "text-teal-400" },
  { icon: Bot, name: "aiogram", color: "text-purple-400" },
  { icon: Database, name: "PostgreSQL", color: "text-blue-500" },
  { icon: Server, name: "Render", color: "text-purple-400" },
  { icon: Zap, name: "FastAPI", color: "text-green-400" },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-[#0a0e27]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Левая колонка: заголовок и текст */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Обо мне
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Привет! Я Андрей — разработчик с опытом создания Telegram-ботов и веб-приложений.
              </p>
              <p>
                Специализируюсь на Python (aiogram, FastAPI) и JavaScript/TypeScript (Next.js, React).
              </p>
              <p>
                Помогаю бизнесу автоматизировать процессы: от простых ботов-визиток до сложных систем с базами данных и интеграциями.
              </p>
            </div>
          </div>

          {/* Правая колонка: стек технологий */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Мой стек технологий
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="dark-card p-4 rounded-lg flex items-center gap-3"
                >
                  <skill.icon className={skill.color} size={20} />
                  <span className="font-medium text-gray-200 text-sm">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}