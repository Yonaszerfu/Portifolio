import type { FooterContent } from '../types/portfolio'

interface FooterProps {
  footer: FooterContent
}

export default function Footer({ footer }: FooterProps) {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>
          © {new Date().getFullYear()} {footer.owner} {footer.built}
        </span>
      </div>
    </footer>
  )
}
