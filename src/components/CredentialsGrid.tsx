import { Code2, Lightbulb, PenTool, Search, Send } from 'lucide-react';
import { portfolioData, type ProcessStep } from '../data/portfolio';
import { SparkMark } from './SparkMark';

function ProcessIcon({ icon }: { icon: ProcessStep['icon'] }) {
  const props = { size: 18, strokeWidth: 1.5 };
  switch (icon) {
    case 'search':
      return <Search {...props} />;
    case 'lightbulb':
      return <Lightbulb {...props} />;
    case 'pen':
      return <PenTool {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'send':
      return <Send {...props} />;
  }
}

export function CredentialsGrid() {
  const { experience, education, skillCategories, process, quote } = portfolioData;
  const skills = skillCategories.flatMap((cat) => cat.items.split(',').map((s) => s.trim()));

  return (
    <>
      {/* Row 1 — three balanced columns */}
      <section className="editorial-band" aria-label="Experience, education and skills">
        <div className="editorial-col editorial-col--experience">
          <h2 className="editorial-col__title">Experience</h2>
          <div className="record-list">
            {experience.map((item) => (
              <article className="record-item" key={item.role}>
                <div className="record-item__head">
                  <h3 className="record-item__role">{item.role}</h3>
                  <span className="record-item__period">{item.period}</span>
                </div>
                <p className="record-item__org">{item.organization}</p>
                <ul className="record-item__bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="editorial-col editorial-col--skills">
          <h2 className="editorial-col__title">Education &amp; Skills</h2>
          <div className="record-list">
            {education.map((item) => (
              <article className="record-item" key={item.degree}>
                <div className="record-item__head">
                  <h3 className="record-item__role">{item.degree}</h3>
                  <span className="record-item__period">{item.period}</span>
                </div>
                <p className="record-item__org">{item.institution}</p>
              </article>
            ))}
          </div>

          <ul className="skill-tags" aria-label="Skills">
            {skills.map((skill) => (
              <li className="skill-tag" key={skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <aside className="quote-panel" aria-label="Personal manifesto">
          <div className="quote-panel__inner">
            <div className="quote-panel__mark" aria-hidden="true">
              &ldquo;
            </div>
            <blockquote className="quote-panel__text">{quote.text}</blockquote>
            <p className="quote-panel__signature">{quote.signature}</p>
          </div>

          <div className="quote-panel__footer">
            <p className="quote-panel__cta">{quote.footerTagline}</p>
            <SparkMark size={14} className="quote-panel__spark" />
          </div>
        </aside>
      </section>

      {/* Row 2 — work process as a compact horizontal timeline */}
      <section className="process-band" aria-labelledby="process-heading">
        <h2 className="editorial-col__title process-band__title" id="process-heading">
          Work Process
        </h2>

        <ol className="process-list">
          {process.map((step) => (
            <li className="process-step" key={step.index}>
              <span className="process-step__icon" aria-hidden="true">
                <ProcessIcon icon={step.icon} />
              </span>
              <div className="process-step__body">
                <h3 className="process-step__title">
                  <span className="process-step__num">{step.index}</span>
                  {step.title}
                </h3>
                <p className="process-step__desc">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
