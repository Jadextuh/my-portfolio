"use client";

import { useState, type FormEvent } from "react";
import {
  MessageCircle,
  Code2,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("_honey")) return;

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/jadextah@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Новая заявка с портфолио — ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result && String(result.success) === "true") {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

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
                  <MessageCircle className="text-purple-400 shrink-0" size={24} />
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
                  <Code2 className="text-purple-400 shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-white">GitHub</p>
                    <p className="text-gray-400">github.com/Jadextuh</p>
                  </div>
                </a>

                <a
                  href="mailto:jadextah@gmail.com"
                  className="flex items-center gap-4 p-4 dark-card rounded-lg"
                >
                  <Mail className="text-purple-400 shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-gray-400">jadextah@gmail.com</p>
                  </div>
                </a>
              </div>

              <p className="text-sm text-gray-500 mt-6">
                Отвечаю обычно в течение дня. Отвечу на Telegram быстрее всего.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Напишите мне
              </h3>

              {status === "success" ? (
                <div
                  className="flex flex-col items-center justify-center text-center h-full min-h-[280px] rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 className="text-emerald-400 mb-4" size={48} />
                  <p className="text-lg font-semibold text-white mb-2">
                    Сообщение отправлено!
                  </p>
                  <p className="text-gray-300 mb-6">
                    Спасибо, что написали. Я получил ваше сообщение и скоро отвечу.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="px-5 py-2.5 ghost-btn text-gray-200 rounded-lg font-medium"
                  >
                    Написать ещё
                  </button>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Ваше имя
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ваше имя"
                      className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Email"
                      className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Сообщение
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      placeholder="Сообщение"
                      rows={5}
                      className="w-full px-4 py-3 bg-[#1e293b] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-500 resize-none"
                    ></textarea>
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200"
                    >
                      <AlertCircle className="shrink-0 mt-0.5" size={18} />
                      <p>
                        Не удалось отправить сообщение. Попробуйте ещё раз или напишите
                        мне напрямую:{" "}
                        <a
                          href="https://t.me/Jadextuh"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-white"
                        >
                          Telegram
                        </a>{" "}
                        ·{" "}
                        <a
                          href="mailto:jadextah@gmail.com"
                          className="underline hover:text-white"
                        >
                          jadextah@gmail.com
                        </a>
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full px-6 py-3 gradient-btn text-white rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Отправляю…
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Отправить
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
