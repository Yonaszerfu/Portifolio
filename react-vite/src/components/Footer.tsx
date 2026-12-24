import type { FooterContent } from '../types/portfolio'
import BackToTop from './BackToTop'

interface FooterProps {
  footer: FooterContent
}

export default function Footer({ footer }: FooterProps) {
  return (
    <footer>
      <BackToTop label={footer.backTopAria} />
      <div className="wrap footer-inner">
        <span>
          © {new Date().getFullYear()} {footer.owner} {footer.built}
        </span>
      </div>
    </footer>
  )
}
