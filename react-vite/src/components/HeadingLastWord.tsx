interface HeadingLastWordProps {
  text: string
}

/** Splits off the trailing word so only that word receives the animated underline. */
export default function HeadingLastWord({ text }: HeadingLastWordProps) {
  const splitIdx = text.lastIndexOf(' ')
  if (splitIdx <= 0) {
    return <span className="title-underline-target">{text}</span>
  }
  return (
    <>
      {text.slice(0, splitIdx + 1)}
      <span className="title-underline-target">{text.slice(splitIdx + 1)}</span>
    </>
  )
}
