import { Icon } from "./icons";

const activities = [
  {
    icon: "basketball",
    title: "Basketball",
    description: "I played varsity basketball at Shenzhen Middle School. I’m now vice-captain of Zhixin College’s basketball team at SUSTech.",
  },
  {
    icon: "football",
    title: "Football",
    description: "I also play for Zhixin College’s football team at SUSTech.",
  },
  {
    icon: "coffee",
    title: "Coffee & Mixology",
    description: "I’m a member of the coffee and mixology clubs at SUSTech.",
  },
  {
    icon: "cello",
    title: "Orchestral Cello",
    description: "As principal cellist in the Shenzhen Symphony Orchestra’s youth and junior ensembles, I played 15+ concerts in Shenzhen and Hong Kong.",
  },
  {
    icon: "music",
    title: "Music at SUSTech",
    description: "At SUSTech, I’m a member of both the Western Instruments Society and the Symphony Orchestra.",
  },
  {
    icon: "award",
    title: "ABRSM Grade 8",
    description: "I passed ABRSM Grade 8 in cello, the highest grade before the performance diplomas.",
  },
  {
    icon: "guitar",
    title: "AlienJam",
    description: "I play bass and rhythm guitar in the band AlienJam.",
  },
  {
    icon: "audio",
    title: "Beatmaking",
    description: "I make beats for rap tracks. I also enjoy listening to pop and R&B.",
  },
  {
    icon: "globe",
    title: "Fitness & Travel",
    description: "I enjoy working out and exploring new places.",
  },
] as const;

export function BeyondCode() {
  return (
    <section id="beyond-code" className="section wrap activities">
      <h2 className="section-title">Beyond Code</h2>
      <div className="activity-grid">
        {activities.map(({ icon, title, description }) => (
          <article key={title}>
            <Icon name={icon} size={25} />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
