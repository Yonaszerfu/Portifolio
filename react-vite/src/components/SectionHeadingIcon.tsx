interface SectionHeadingIconProps {
  icon: string
  alt: string
}

/** Inline amber section heading icon displayed to the left of section titles. */
export default function SectionHeadingIcon({ icon, alt }: SectionHeadingIconProps) {
  return (
    <img
      className="section-heading-icon"
      src={`${import.meta.env.BASE_URL}icons/${icon}`}
      alt={alt}
      width={44}
      height={44}
      aria-hidden="true"
    />
  )
}
