import { ExternalLink, Code2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

function hasLink(link: string): boolean {
  return !!link && link.trim() !== "" && link.trim() !== "#";
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 relative overflow-hidden grid-bg">
      <div className="glow-purple top-20 left-0"></div>
      <div className="glow-blue bottom-20 right-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Портфолио
        </h2>
        <p className="text-lg text-gray-400 mb-12 text-center">
          Проекты, которые я разработал
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const showBotLink = hasLink(project.botLink);
            const showGithubLink = hasLink(project.githubLink);
            const showExternalLinks = showBotLink || showGithubLink;

            return (
              <div
                key={project.slug}
                className="gradient-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  {project.preview ? (
                    <Image
                      src={project.preview}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="placeholder-box w-full h-full">
                      Фото с ботом
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.shortDescription}</p>

                  <ul className="space-y-2 mb-4">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-gray-300">
                        <span className="text-purple-400 font-bold">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {showExternalLinks && (
                    <div className="flex gap-3 mb-3">
                      {showBotLink && (
                        <a
                          href={project.botLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 px-4 py-2 gradient-btn text-white rounded-lg font-medium flex items-center justify-center gap-2"
                        >
                          <ExternalLink size={18} />
                          Открыть бота
                        </a>
                      )}
                      {showGithubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Исходный код проекта «${project.title}» на GitHub`}
                          title="Исходный код на GitHub"
                          className={`${showBotLink ? "" : "flex-1"} px-4 py-2 ghost-btn text-gray-300 rounded-lg font-medium flex items-center justify-center gap-2`}
                        >
                          <Code2 size={18} />
                          {!showBotLink && <span>Исходный код</span>}
                        </a>
                      )}
                    </div>
                  )}

                  <div className="mt-auto">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="block w-full px-4 py-2 ghost-btn text-gray-300 rounded-lg font-medium flex items-center justify-center gap-2"
                    >
                      Подробнее
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}