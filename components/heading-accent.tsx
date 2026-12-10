const ALIGN = {
  center: 'mx-auto',
  start: '',
  responsive: 'mx-auto sm:mx-0',
}

// Short orange rule under a section heading. Hidden everywhere except Variant C.
export function HeadingAccent({ align = 'center' }: { align?: keyof typeof ALIGN }) {
  return <span aria-hidden className={`mt-5 hidden h-1 w-16 rounded-full bg-orange variant-c:block ${ALIGN[align]}`} />
}
