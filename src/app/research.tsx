import Image from "next/image";
import { Fragment } from "react";
import { preprints } from "./publications";

const affiliations = {
  wisconsin: {
    name: "University of Wisconsin–Madison",
    url: "https://www.wisc.edu/",
    image: "/affiliations/uw-madison-seal.png",
    style: "object-contain mix-blend-multiply dark:invert dark:mix-blend-screen",
  },
  sustech: {
    name: "Southern University of Science and Technology",
    url: "https://www.sustech.edu.cn/en/",
    image: "/affiliations/sustech.png",
    style: "object-cover scale-125",
  },
  isus: {
    name: "Lab for Intelligent Sensing and Unmanned Systems at SUSTech",
    url: "https://github.com/sustech-isus",
    image: "/affiliations/qi-hao-lab.png",
    style: "object-contain invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen",
  },
  sqlab: {
    name: "Software Quality Lab at SUSTech",
    url: "https://sqlab-sustech.github.io/",
    image: "/affiliations/yepang-liu-lab.png",
    style: "object-contain mix-blend-multiply dark:invert dark:mix-blend-screen",
  },
};

function Affiliation({ id }: { id: keyof typeof affiliations }) {
  const { name, url, image, style } = affiliations[id];
  return (
    <a
      href={url}
      title={name}
      aria-label={name}
      target="_blank"
      rel="noreferrer"
      className="relative block size-8 shrink-0 overflow-hidden sm:size-10 motion-safe:transition-transform hover:scale-105"
    >
      <Image src={image} alt="" fill sizes="40px" className={style} />
    </a>
  );
}

const heading = "mb-9 text-center text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400";
const card = "border border-gray-100 dark:border-white/10 bg-white/70 dark:bg-white/5 shadow-sm hover:shadow-md transition-shadow";
const link = "text-blue-600 dark:text-blue-400 hover:underline underline-offset-4";

const experience = [
  {
    institution: "University of Wisconsin–Madison",
    affiliation: "wisconsin",
    appointment: {
      period: "Spring 2027 · Upcoming",
      role: "Visiting Student Researcher",
    },
    description: (
      <>
        <strong className="mb-1 block font-semibold text-gray-900 dark:text-white">
          Prediction and Action Lab (PAL)
        </strong>
        Under the guidance of{" "}
        <a href="https://pages.cs.wisc.edu/~jphanna/" target="_blank" rel="noreferrer" className={link}>
          Prof. Josiah P. Hanna
        </a>
        , I will study how to transfer policies learned in simulation to the real world.
      </>
    ),
    topics: ["Sim2Real", "Reinforcement Learning (RL)"],
  },
  {
    institution: "SUSTech Software Quality Lab",
    affiliation: "sqlab",
    appointment: null,
    description: (
      <>
        I work under the supervision of{" "}
        <a href="https://yepangliu.github.io/" target="_blank" rel="noreferrer" className={link}>
          Prof. Yepang Liu
        </a>
        . My work on WebCover uses reinforcement learning to explore untested parts of web applications.
      </>
    ),
    topics: ["Software Engineering", "Automated Testing"],
  },
] as const;

export function ResearchExperience() {
  return (
    <section id="research" className="mb-24 scroll-mt-24">
      <h2 className={heading}>Research Experience</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {experience.map(({ institution, affiliation, appointment, description, topics }) => (
          <article key={institution} className={`${card} flex flex-col rounded-[2rem] p-6 lg:p-8`}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold tracking-tight text-balance">{institution}</h3>
              <Affiliation id={affiliation} />
            </div>
            {appointment && (
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span>{appointment.period}</span>
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800 dark:bg-white/10 dark:text-gray-100">
                  {appointment.role}
                </span>
              </div>
            )}
            <p className="mt-4 mb-5 leading-relaxed text-gray-600 dark:text-gray-300 [&_a]:whitespace-nowrap">{description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {topics.map(topic => (
                <span key={topic} className="rounded-full bg-blue-50 dark:bg-blue-500/10 px-2.5 lg:px-3 py-1 text-xs lg:text-sm font-medium text-blue-700 dark:text-blue-300">
                  {topic}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Publications() {
  return (
    <section id="publications" className="mb-24 scroll-mt-24">
      <h2 className={heading}>Publications</h2>
      <h3 id="preprints" className="mb-4 scroll-mt-20 text-2xl font-semibold tracking-tight">Preprints</h3>
      <div className="space-y-4">
        {preprints.map(paper => {
          const url = `https://arxiv.org/abs/${paper.arxiv}`;
          return (
            <article key={paper.arxiv} className={`${card} rounded-3xl p-5 sm:px-7 sm:py-6`}>
              <div className="float-right ml-3 sm:ml-6 flex gap-1 max-sm:flex-col">
                <Affiliation id="sustech" />
                {paper.lab && <Affiliation id={paper.lab} />}
              </div>
              {paper.review && <p className="mb-1 text-sm font-medium text-sky-700 dark:text-sky-300">{paper.review}</p>}
              <h4 className="text-lg font-semibold leading-snug tracking-tight text-pretty">
                <a href={url} target="_blank" rel="noreferrer" className="underline decoration-gray-300 dark:decoration-gray-700 decoration-1 underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400 hover:decoration-current">
                  {paper.title}
                </a>
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300 text-pretty">
                {paper.authors.map((author, index) => (
                  <Fragment key={author}>
                    {index > 0 && ", "}
                    <span className="whitespace-nowrap">
                      {author === "Dongsheng Hou" ? <strong className="text-gray-900 dark:text-white">{author}</strong> : author}
                    </span>
                  </Fragment>
                ))}
                <span className="whitespace-nowrap"> · {paper.year}</span>
              </p>
              <details className="group mt-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  {paper.summary}{" "}
                  <span className={`${link} inline-flex items-center gap-1 font-medium group-hover:underline`}>
                    Abstract
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 group-open:rotate-180">
                      <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-gray-200 dark:border-white/10 pt-4">
                  <p>{paper.abstract}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{paper.contributions}</p>
                  <p className="text-sm">
                    <a href={url} target="_blank" rel="noreferrer" className={link}>arXiv:{paper.arxiv}</a>
                    {paper.versionNote && <> · {paper.versionNote}</>}
                  </p>
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
