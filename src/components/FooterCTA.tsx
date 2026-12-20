import { useState } from 'react';
import { ArrowRight, ArrowUp, Github, Mail, MapPin } from 'lucide-react';
import { portfolioData, type ContactItem } from '../data/portfolio';
import { SparkMark } from './SparkMark';

function ContactIcon({ id }: { id: ContactItem['id'] }) {
  const props = { size: 16, strokeWidth: 1.5 };
  switch (id) {
    case 'email':
      return <Mail {...props} />;
    case 'github':
      return <Github {...props} />;
    case 'location':
      return <MapPin {...props} />;
  }
}

export function FooterCTA() {
  const { footer, contacts, meta } = portfolioData;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const email = contacts.find((c) => c.id === 'email');
  const ctaHref = email && !email.isPlaceholder && email.href ? email.href : '#contact';

  const handleCopy = async (item: ContactItem) => {
    try {
      await navigator.clipboard.writeText(item.value);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  const rowInner = (item: ContactItem) => (
    <>
      <span className="contact-row__icon" aria-hidden="true">
        <ContactIcon id={item.id} />
      </span>
      <span className="contact-row__meta">
        <span className="contact-row__label">
          {item.label}
          {copiedId === item.id && <span className="contact-row__copied">Copied</span>}
        </span>
        <span className="contact-row__value">{item.value}</span>
      </span>
    </>
  );

  return (
    <footer id="contact">
      <div className="footer-band">
        <div className="footer-band__lead">
          <h2 className="footer-band__headline">
            {footer.headlineLine1}
            <br />
            {footer.headlineLine2}
            <SparkMark size={22} className="footer-band__spark" />
          </h2>
          <p className="footer-band__copy">{footer.copy}</p>
          <a href={ctaHref} className="footer-band__cta">
            <span className="footer-band__cta-circle" aria-hidden="true">
              <ArrowRight size={16} />
            </span>
            <span>{footer.ctaText}</span>
          </a>
        </div>

        <ul className="contact-list" aria-label="Contact details">
          {contacts.map((item) => (
            <li key={item.id}>
              {item.href && !item.isPlaceholder ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="contact-row"
                >
                  {rowInner(item)}
                </a>
              ) : item.id === 'location' ? (
                <div className="contact-row contact-row--static">{rowInner(item)}</div>
              ) : (
                <button
                  type="button"
                  className="contact-row"
                  onClick={() => handleCopy(item)}
                  title={`Copy ${item.label.toLowerCase()}`}
                >
                  {rowInner(item)}
                </button>
              )}
            </li>
          ))}
        </ul>

        <div className="footer-visual" aria-hidden="true">
          <img
            src={meta.footerLaptopImage}
            alt=""
            className="footer-visual__img"
            loading="lazy"
            decoding="async"
            width={1100}
            height={619}
          />
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Saravanan S. · Saro</span>
        <a href="#top" className="footer-bottom__top">
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
