import Image from "next/image";
import { BeyondCode } from "./beyond-code";
import { Icon } from "./icons";
import { Navigation } from "./navigation";
import { Education, Publications, ResearchExperience, ScholarLink } from "./research";

const interests = [
  "Reinforcement Learning", "Game Theory", "World Models",
  "Software Engineering", "Multi-Agent RL", "Automated Testing",
];

const github = "https://github.com/Harryfutcoder";
const socialLinks = [
  ["GitHub", github],
  ["Instagram", "https://www.instagram.com/ishowmilliondollars/"],
  ["Xiaohongshu", "https://www.xiaohongshu.com/user/profile/62b5d3e5000000001902bdc4"],
  ["Zhihu", "https://www.zhihu.com/people/harry-27-89"],
];

const emails = ["12410421@mail.sustech.edu.cn", "harryhou174@gmail.com"];

function Hero() {
  return (
    <section id="about" aria-labelledby="name">
      <div className="hero">
        <div className="wrap hero-body">
          <div className="portrait">
            <Image
              src="/profile.JPG" alt="Portrait photo of Dongsheng Hou"
              width={1152} height={1728} preload className="w-full h-auto"
            />
          </div>
          <div className="hero-title">
            <h1 id="name">Dongsheng Hou</h1>
            <p className="byline">
              <span>Undergraduate Researcher</span>
              <span>Shenzhen, China</span>
            </p>
          </div>
          <div className="hero-copy">
            <p>
              I study computer science and engineering at <a href="https://www.sustech.edu.cn/en/">SUSTech</a>.
              At the <a href="https://sqlab-sustech.github.io/">Software Quality Lab</a> in{" "}
              <a href="https://ritas.sustech.edu.cn/99" title="Research Institute of Trustworthy Autonomous Systems">RITAS</a>,
              I work with <a href="https://yepangliu.github.io/">Prof. Yepang Liu</a> on reinforcement learning for automated software testing.
            </p>
            <p>
              In spring 2027, I’ll join the Prediction and Action Lab at <span className="whitespace-nowrap">UW–Madison</span>{" "}
              to study sim-to-real transfer with{" "}
              <a href="https://pages.cs.wisc.edu/~jphanna/">Prof. Josiah P. Hanna</a>.
            </p>
            <div className="hero-actions">
              <a className="action primary" href="#publications">View publications <Icon name="down" size={17} /></a>
              <div className="profile-links">
                <ScholarLink />
                <a href={github} target="_blank" rel="noreferrer">
                  GitHub <Icon name="external" size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="interests" className="interest-strip">
        <div className="wrap">
          <h2>Research Interests</h2>
          <ul>{interests.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-main">
          <h2 className="section-title">Contact</h2>
          <div className="contact-mails">
            {emails.map(email => (
              <a href={`mailto:${email}`} key={email}>
                {email} <Icon name="external" size={16} />
              </a>
            ))}
          </div>
          <div className="social-links">
            {socialLinks.map(([label, url]) => (
              <a href={url} target="_blank" rel="noreferrer" key={label}>
                {label}<Icon name="external" size={14} />
              </a>
            ))}
          </div>
        </div>
        <div className="colophon">
          <p>© {new Date().getFullYear()} Dongsheng Hou</p>
          <a href="#about">Back to top <Icon name="up" size={15} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Education />
        <ResearchExperience />
        <Publications />
        <BeyondCode />
      </main>
      <Contact />
    </>
  );
}
