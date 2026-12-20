const steps = [
  {
    number: "01",
    title: "Обсуждение и оценка",
    description:
      "Вы описываете задачу своими словами — сложное техническое задание не требуется. Я уточняю детали, предлагаю оптимальное решение и фиксирую точную стоимость и сроки до старта работ.",
  },
  {
    number: "02",
    title: "Прототип и разработка",
    description:
      "Создаю архитектуру проекта и пишу чистый код. Держу вас в курсе на каждом этапе и показываю промежуточные результаты, чтобы вы видели прогресс и могли вовремя скорректировать детали.",
  },
  {
    number: "03",
    title: "Тестирование и правки",
    description:
      "Проверяю работу всех функций, кнопок и форм на разных устройствах. Вношу финальные правки по вашим пожеланиям, пока проект не будет полностью соответствовать задаче.",
  },
  {
    number: "04",
    title: "Запуск и поддержка",
    description:
      "Переношу проект на ваш сервер или хостинг, настраиваю стабильную работу 24/7 и передаю все доступы. После сдачи даю бесплатную гарантию 14 дней на исправление любых технических ошибок.",
  },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="py-20 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple top-0 left-0"></div>
      <div className="glow-blue bottom-0 right-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Как я работаю
        </h2>
        <p className="text-lg text-gray-400 mb-12 text-center">
          Прозрачный процесс от идеи до запуска
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="dark-card rounded-2xl p-8 relative overflow-hidden"
            >
              {/* Большой номер на фоне */}
              <span className="absolute -top-4 -right-4 text-9xl font-bold text-purple-500/5 select-none">
                {step.number}
              </span>

              <div className="relative z-10">
                {/* Номер в круге */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-6">
                  <span className="text-white font-bold text-xl">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}