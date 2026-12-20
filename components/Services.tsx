import { Bot, Globe, Settings } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Telegram-боты",
    description: "Разработка ботов любой сложности",
    price: "От 5 000 ₽",
    features: [
      "Боты-визитки",
      "Боты для записи",
      "Боты для продаж",
      "Интеграции с CRM",
    ],
  },
  {
    icon: Globe,
    title: "Веб-сайты",
    description: "Создание современных сайтов",
    price: "От 15 000 ₽",
    features: [
      "Сайты-визитки",
      "Лендинги",
      "Корпоративные сайты",
      "Интернет-магазины",
    ],
  },
  {
    icon: Settings,
    title: "Автоматизация",
    description: "Оптимизация бизнес-процессов",
    price: "От 10 000 ₽",
    features: [
      "Парсинг данных",
      "Интеграции API",
      "Скрипты и утилиты",
      "Консультации",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 relative overflow-hidden grid-bg">
      {/* Свечения */}
      <div className="glow-purple top-0 right-0"></div>
      <div className="glow-blue bottom-0 left-0"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Услуги
        </h2>
        <p className="text-lg text-gray-400 mb-12 text-center">
          Что я могу сделать для вас
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="gradient-card rounded-2xl p-8"
            >
              {/* Иконка в круге с градиентом */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-6 shadow-lg">
                <service.icon className="text-white" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              <p className="text-3xl font-bold gradient-text mb-6">
                {service.price}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300">
                    <span className="text-purple-400">•</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block w-full px-6 py-3 gradient-btn text-white rounded-lg font-medium text-center"
              >
                Заказать
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}