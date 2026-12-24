import SectionHeadingIcon from './SectionHeadingIcon'
import type { CertificationItem, CertificationsContent, Language } from '../types/portfolio'

// Certifications data — replace placeholder entries 1-4 with your real certificates
const CERTIFICATIONS_DATA: CertificationItem[] = [
  { provider: '[Provider 1]', course: '[Course / Certificate 1]' },
  { provider: '[Provider 2]', course: '[Course / Certificate 2]' },
  { provider: '[Provider 3]', course: '[Course / Certificate 3]' },
  { provider: '[Provider 4]', course: '[Course / Certificate 4]' },
  { provider: '5 Million Coders', course: 'Programming' },
]

interface CertificationsProps {
  certifications: CertificationsContent
  lang: Language
}

export default function Certifications({ certifications, lang }: CertificationsProps) {
  return (
    <section id="certifications" aria-labelledby="certifications-heading">
      <div className="wrap">
        <h2 id="certifications-heading" className="section-heading">
          <SectionHeadingIcon icon="certifications.png" alt="Certifications icon" />
          <span>{certifications.heading}</span>
        </h2>

        <div className="cert-marquee">
          <div className="cert-track">
            {[0, 1].map((copyIdx) => (
              <ul
                key={copyIdx}
                className="cert-group"
                aria-hidden={copyIdx === 1 || undefined}
              >
                {CERTIFICATIONS_DATA.map((item, idx) => {
                  const tr = lang === 'am' ? certifications.items[idx] : undefined
                  const courseText = tr?.course || item.course

                  return (
                    <li
                      key={`${copyIdx}-${idx}`}
                      className="cert-card"
                      tabIndex={copyIdx === 0 ? 0 : -1}
                    >
                      <span className="cert-icon-wrap" aria-hidden="true">
                        <img
                          className="cert-icon"
                          src={`${import.meta.env.BASE_URL}icons/certifications.png`}
                          alt=""
                          width={28}
                          height={28}
                        />
                      </span>
                      <div className="cert-meta">
                        <span className="cert-provider">{item.provider}</span>
                        <h3 className="cert-course">{courseText}</h3>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
