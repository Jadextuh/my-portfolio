import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Code2, Check, Bot } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Проект не найден" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — кейс`,
      description: project.shortDescription,
      url: `/portfolio/${project.slug}`,
      images: [
        {
          url: project.preview,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — кейс`,
      description: project.shortDescription,
      images: [project.preview],
    },
  };
}

function hasLink(link: string): boolean {
  return !!link && link.trim() !== "" && link.trim() !== "#";
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const showBotLink = hasLink(project.botLink);
  const showGithubLink = hasLink(project.githubLink);
  const showExternalLinks = showBotLink || showGithubLink;

  return (
    <main className="min-h-screen bg-[#0a0e27] pt-24 pb-20 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple top-0 left-0"></div>
      <div className="glow-blue bottom-0 right-0"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8 font-medium"
        >
          <ArrowLeft size={20} />
          Назад к портфолио
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Bot className="text-purple-400 shrink-0" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              {project.title}
            </h1>
          </div>
          <p className="text-xl text-gray-400 mb-8">{project.shortDescription}</p>

          {showExternalLinks && (
            <div className="flex flex-wrap gap-3">
              {showBotLink && (
                <a
                  href={project.botLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 gradient-btn text-white rounded-lg font-medium flex items-center gap-2"
                >
                  <ExternalLink size={20} />
                  Открыть бота
                </a>
              )}
              {showGithubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 ghost-btn text-gray-300 rounded-lg font-medium flex items-center gap-2"
                >
                  <Code2 size={20} />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">О проекте</h2>
          <div className="space-y-4">
            {project.fullDescription.map((para, i) => (
              <p key={i} className="text-lg text-gray-300 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Скриншоты интерфейса</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {project.screenshots.map((shot) => (
              <div key={shot.title} className="dark-card rounded-xl overflow-hidden">
                {shot.src ? (
                  <div className="relative w-full h-80 bg-[#0a0e27]/50">
                    <Image
                      src={shot.src}
                      alt={shot.title}
                      fill
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="placeholder-box w-full h-48">
                    Скриншот: {shot.title}
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-1">{shot.title}</h3>
                  <p className="text-sm text-gray-400">{shot.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Функционал</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {project.detailedFeatures.map((feat) => (
              <div key={feat.title} className="dark-card rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Check className="text-purple-400 shrink-0" size={20} />
                  {feat.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Технологии</h2>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full font-medium border border-purple-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Результат</h2>
          <ul className="space-y-3">
            {project.results.map((res) => (
              <li key={res} className="flex items-start gap-3 text-lg text-gray-300">
                <Check className="text-purple-400 mt-1 shrink-0" size={24} />
                {res}
              </li>
            ))}
          </ul>
        </section>

        <div className="border-t border-purple-500/20 pt-8 flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium"
          >
            <ArrowLeft size={20} />
            Все проекты
          </Link>
          <Link
            href="/#contact"
            className="px-5 py-3 gradient-btn text-white rounded-lg font-medium"
          >
            Заказать похожий проект
          </Link>
        </div>
      </div>
    </main>
  );
}
