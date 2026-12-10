const ALIGN = {
  center: 'mx-auto',
  start: '',
  responsive: 'mx-auto sm:mx-0',
}

type HeadingAccentProps = {
  align?: keyof typeof ALIGN
  // Each variant's colour can be switched off for headings it does not style
  lime?: boolean
  baby?: boolean
}

// Short rule under a section heading. Hidden everywhere except Variant C (orange),
// Variant A (lime) and Variant D (baby blue).
export function HeadingAccent({ align = 'center', lime = true, baby = true }: HeadingAccentProps) {
  return (
    <span
      aria-hidden
      className={`mt-5 hidden h-1 w-16 rounded-full bg-orange variant-c:block ${
        lime ? 'variant-a:block variant-a:bg-lime' : ''
      } ${baby ? 'variant-d:block variant-d:bg-baby' : ''} ${ALIGN[align]}`}
    />
  )
}
