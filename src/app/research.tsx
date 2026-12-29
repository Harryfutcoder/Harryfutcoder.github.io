import Image from "next/image";
import { Fragment } from "react";
import { preprints } from "./publications";
import { Icon } from "./icons";

const affiliations = {
  wisconsin: {
    name: "University of Wisconsin–Madison",
    url: "https://www.wisc.edu/",
    image: "/affiliations/uw-madison-seal.png",
    style: "object-contain mix-blend-multiply dark:invert dark:mix-blend-screen",
  },
  xsquare: {
    name: "X Square Robot",
    url: "https://x2robot.com/en",
    image: "/affiliations/x-square.png",
    style: "object-contain scale-[1.85] mix-blend-multiply dark:invert dark:mix-blend-screen",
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
      className="affiliation"
    >
      <Image src={image} alt="" fill sizes="40px" className={style} />
    </a>
  );
}

const wisconsinVisit = {
  institution: "University of Wisconsin–Madison",
  lab: "Prediction and Action Lab (PAL)",
  period: "Spring 2027 · Upcoming",
  role: "Visiting Student Researcher",
};

const education = [
  {
    institution: wisconsinVisit.institution,
    program: `${wisconsinVisit.role} · ${wisconsinVisit.lab}`,
    period: wisconsinVisit.period,
  },
  {
    institution: "Southern University of Science and Technology (SUSTech)",
    program: "Undergraduate · Computer Science and Engineering",
    period: "Class of 2028",
  },
  {
    institution: "Shenzhen Middle School",
    program: "High School",
    period: "Class of 2024",
  },
];

export function Education() {
  return (
    <section id="education" className="section split wrap education">
      <h2 className="section-title">Education</h2>
      <ul>
        {education.map(({ institution, program, period }) => (
          <li key={institution}>
            <div>
              <h3>{institution}</h3>
              <p>{program}</p>
            </div>
            <span>{period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const experience = [
  {
    title: wisconsinVisit.institution,
    affiliation: "wisconsin",
    appointment: wisconsinVisit,
    description: (
      <>
        <strong className="lab-name">
          {wisconsinVisit.lab}
        </strong>
        Under the guidance of{" "}
        <a href="https://pages.cs.wisc.edu/~jphanna/" target="_blank" rel="noreferrer">
          Prof. Josiah P. Hanna
        </a>
        , I will study how to transfer policies learned in simulation to the real world.
      </>
    ),
    topics: ["Sim2Real", "Reinforcement Learning (RL)"],
  },
  {
    title: "SUSTech Software Quality Lab",
    affiliation: "sqlab",
    appointment: { period: "Current", role: "Undergraduate Researcher" },
    description: (
      <>
        I work under the supervision of{" "}
        <a href="https://yepangliu.github.io/" target="_blank" rel="noreferrer">
          Prof. Yepang Liu
        </a>
        . My work on WebCover uses reinforcement learning to explore untested parts of web applications.
      </>
    ),
    topics: ["Software Engineering", "Automated Testing"],
  },
  {
    title: "X Square Robot Hackathon",
    affiliation: "xsquare",
    appointment: { period: "2026", role: "Team Member" },
    description: "At the hackathon in Shenzhen, my team built an agentic system for the Quanta X1 Pro robot using WALL-OSS-1.0 and X Square’s robot API.",
    topics: ["Robot Learning", "Embodied AI"],
  },
] as const;

export function ResearchExperience() {
  return (
    <section id="research" className="section split wrap research">
      <h2 className="section-title">Research Experience</h2>
      <div className="entries">
        {experience.map(({ title, affiliation, appointment, description, topics }) => (
          <article key={title}>
            <div className="entry-heading">
              <div>
                <p className="position">
                  <span>{appointment.period}</span>
                  <span>{appointment.role}</span>
                </p>
                <h3>{title}</h3>
              </div>
              <Affiliation id={affiliation} />
            </div>
            <p className="research-copy">{description}</p>
            <ul className="topics">
              {topics.map(topic => <li key={topic}>{topic}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ScholarLink() {
  return (
    <a className="scholar-link" href="https://scholar.google.com/citations?user=m9LGjUcAAAAJ&hl=en" target="_blank" rel="noreferrer">
      Google Scholar <Icon name="external" size={15} />
    </a>
  );
}

export function Publications() {
  return (
    <section id="publications" className="section split wrap publications">
      <div className="publications-heading">
        <h2 className="section-title">Publications</h2>
        <h3 id="preprints">Preprints</h3>
        <ScholarLink />
      </div>
      <div className="entries">
        {preprints.map(paper => {
          const url = `https://arxiv.org/abs/${paper.arxiv}`;
          return (
            <article key={paper.arxiv}>
              <div className="paper-marks">
                <Affiliation id="sustech" />
                {paper.lab && <Affiliation id={paper.lab} />}
              </div>
              {paper.review && <p className="paper-review">{paper.review}</p>}
              <h4>
                <a href={url} target="_blank" rel="noreferrer">{paper.title}</a>
              </h4>
              <p className="authors">
                {paper.authors.map((author, index) => (
                  <Fragment key={author}>
                    {index > 0 && ", "}
                    <span>{author === "Dongsheng Hou" ? <strong>{author}</strong> : author}</span>
                  </Fragment>
                ))}
                <span> · {paper.year}</span>
              </p>
              <p className="paper-summary">{paper.summary}</p>
              <div className="paper-actions">
                <a className="paper-link" href={url} target="_blank" rel="noreferrer">
                  arXiv <Icon name="external" size={13} />
                </a>
                <details>
                  <summary><Icon name="plus" size={15} /> Abstract</summary>
                  <div className="abstract">
                    <p>{paper.abstract}</p>
                    <p>{paper.contributions}</p>
                    <p>
                      <a href={url} target="_blank" rel="noreferrer">arXiv:{paper.arxiv}</a>
                      {paper.versionNote && <> · {paper.versionNote}</>}
                    </p>
                  </div>
                </details>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
