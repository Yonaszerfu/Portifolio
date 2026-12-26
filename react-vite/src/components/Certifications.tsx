import SectionHeadingIcon from './SectionHeadingIcon'
import type { CertificationItem, CertificationsContent } from '../types/portfolio'

// Certifications data — add, remove, or edit certificates here
const CERTIFICATIONS_DATA: CertificationItem[] = [
  { provider: 'Safaricom Talent Cloud', course: 'Full Stack Web Development' },
  { provider: 'Cisco', course: 'Networking Technician' },
  { provider: 'Venture Meda & iceaddis', course: 'E-commerce' },
  { provider: 'Cursa', course: 'UI/UX Design' },
  { provider: '5 Million Coders', course: 'Programming' },
]

interface CertificationsProps {
  certifications: CertificationsContent
}

export default function Certifications({ certifications }: CertificationsProps) {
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
                {CERTIFICATIONS_DATA.map((item, idx) => (
                  <li
                    key={`${copyIdx}-${idx}`}
                    className="cert-card"
                  >
                    <div className="cert-meta">
                      <span className="cert-provider">{item.provider}</span>
                      <h3 className="cert-course">{item.course}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
