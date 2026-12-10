const ALIGN = {
  center: 'mx-auto',
  start: '',
  responsive: 'mx-auto sm:mx-0',
}

// Short rule under a section heading. Hidden everywhere except Variant C (orange)
// and, unless `lime` is false, Variant A (lime).
export function HeadingAccent({ align = 'center', lime = true }: { align?: keyof typeof ALIGN; lime?: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-5 hidden h-1 w-16 rounded-full bg-orange variant-c:block ${
        lime ? 'variant-a:block variant-a:bg-lime' : ''
      } ${ALIGN[align]}`}
    />
  )
}
