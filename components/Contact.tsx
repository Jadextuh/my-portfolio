import { MessageCircle, Code2, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple top-20 left-1/4"></div>
      <div className="glow-blue bottom-20 right-1/4"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Контакты
        </h2>
        <p className="text-lg text-gray-400 mb-12 text-center">
          Готов обсудить ваш проект
        </p>

        <div className="dark-card rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Способы связи
              </h3>

              <div className="space-y-4">
                <a
                  href="https://t.me/Jadextuh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 dark-card rounded-lg"
                >
                  <MessageCircle className="text-purple-400" size={24} />
                  <div>
                    <p className="font-semibold text-white">Telegram</p>
                    <p className="text-gray-400">@Jadextuh</p>
                  </div>
                </a>

                <a
                  href="https://github.com/Jadextuh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 dark-card rounded-lg"
                >
                  <Code2 className="text-purple-400" size={24} />
                  <div>
                    <p className="font-semibold text-white">GitHub</p>
                    <p className="text-gray-400">github.com/Jadextuh</p>
                  </div>
                </a>

                <a
                  href="mailto:jadextah@gmail.com"
                  className="flex items-center gap-4 p-4 dark-card rounded-lg"
                >
                  <Mail className="text-purple-400" size={24} />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-gray-400">jadextah@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Напишите мне
              </h3>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500"
                />
                <textarea
                  placeholder="Сообщение"
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500 resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full px-6 py-3 gradient-btn text-white rounded-lg font-medium"
                >
                  Отправить
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}