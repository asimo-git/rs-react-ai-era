const NAME = 'Ekaterina Kovaleva';

const INTRO = 'Frontend developer from Yerevan, Armenia';
const LANGUAGE = 'English: upper-intermediate. Native language: Russian';

const ABOUT = [
  'A geologist by daylight, a frontend developer after dark. 🌑',
  `I completed the Frontend and React courses at The Rolling Scopes School in 2024. Since then, I've been turning what I learn into real projects — building websites for real-life quests, small businesses, and just for fun. Also I spent around five months as a Frontend Team Lead at Alfa Ecosystem, an apartment-rental startup built entirely by interns.`,
  'I enjoy learning by building things, figuring out how they work, and making them better. I use AI tools as part of my workflow and tend to prefer Claude and Antigravity. My next goal is to deepen my React knowledge and gradually move towards full-stack development.',
];

const SKILLS = [
  'React',
  'React Router',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3 / SCSS',
  'Responsive Design',
  'Accessibility (a11y)',
  'FSD',
  'Vite',
  'Jest / Vitest',
  'Zustand',
  'Redux',
  'REST API',
  'Git',
  'PWA',
  'SPA',
  'npm / pnpm',
  'Vercel',
  'Figma',
];

const LINKS = [
  { href: 'https://portfolio-kovaleva.vercel.app/en', label: 'Portfolio' },
  { href: 'https://rs.school/courses/reactjs', label: 'RS School React course' },
];

export function AboutPage() {
  return (
    <>
      <section className="flex-container">
        <img
          className="about-photo"
          src="/foto.png"
          alt={`Portrait of ${NAME}`}
          width="180"
          height="180"
        />
        <div>
          <h2>{NAME}</h2>
          <p>{INTRO}</p>
          <p>{LANGUAGE}</p>
          <ul
            className="links flex-container"
            aria-label="Portfolio and courses. Links open in a new tab"
          >
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h3>About me</h3>
        {ABOUT.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>

      <section>
        <h3>Skills</h3>
        <ul className="skills flex-container">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
