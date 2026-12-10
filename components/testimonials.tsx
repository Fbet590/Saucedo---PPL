'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'

const REVIEWS = [
  {
    name: 'Cinthya U.',
    rating: 5,
    date: '2 months ago',
    quote:
      "They did an amazing job transforming my backyard! The artificial turf, travertine, and overall layout look fantastic. Their communication was great from start to finish — they kept me informed every step of the way. The whole crew is pleasant, professional, and easy to work with. If you're looking for quality landscaping work, I highly recommend them!",
    source: 'Google Review',
  },
  {
    name: 'Cory & Sarah M.',
    rating: 5,
    date: '5 months ago',
    quote:
      "The crew was top notch! We got around 9-10 quotes from different companies and they stood out. The owner was really helpful making our ideas come to life when giving us our estimate. We really liked how we were able to see the material in person so we were confident in our selection. They turned our backyard from dirt to dream in less than 5 days. Highly recommend and we'll be using them again for any future projects!",
    source: 'Google Review',
  },
  {
    name: 'Vanesa U.',
    rating: 5,
    date: '2 months ago',
    quote:
      'Great experience from start to finish! They were professional, efficient, affordable, and completed my backyard incredibly quickly. Everything turned out great, and I would definitely recommend them!',
    source: 'Google Review',
  },
  {
    name: 'Estrella M.',
    rating: 5,
    date: '4 months ago',
    quote:
      'Soo happy we decided to go with this team! They made the process so easy and pleasant from beginning to end. The owner was very professional and had so much patience when I was indecisive on how I wanted my yard, which made him that much more trustworthy. Now that our yard is done we still keep them as our landscaper and our front and backyard always look great. Super fast, friendly and affordable. Highly recommend!',
    source: 'Google Review',
  },
  {
    name: 'Rob V.',
    rating: 5,
    date: '1 month ago',
    quote:
      'After having several companies give us quotes, we finally settled on this crew to complete our backyard project, and we could not be happier with the results. From the initial consultation through the final walkthrough, the team was professional, responsive, and attentive to every detail. Their quality of workmanship exceeded our expectations. The crew showed up on time every day, kept the work area clean, and made sure everything was completed correctly. As a Military Veteran, I look for honor and integrity, and in my opinion they brought that throughout the project. I would gladly use them again.',
    source: 'Google Review',
  },
  {
    name: 'Tina W.',
    rating: 5,
    date: '2 months ago',
    quote:
      "They were amazing! They helped us through the whole process and everyone was very nice. We LOVE our backyard! It was exactly what we were wanting. Can't wait for it to cool down so we can really enjoy it! Our dogs are loving the pet turf too!",
    source: 'Google Review',
  },
  {
    name: 'Christopher A.',
    rating: 5,
    date: '2 months ago',
    quote:
      'Great experience from start to finish! They did an amazing job on our turf and backyard. The crew was professional, efficient, and paid attention to the details. Our backyard looks incredible. Highly recommend!',
    source: 'Google Review',
  },
  {
    name: 'Tracy A.',
    rating: 5,
    date: '2 months ago',
    quote:
      "We had them do our outdoor kitchen and pergola, and we're really happy with how everything turned out. They made sure the work was done the way we requested. The pricing was reasonable, and they were very pleasant and easy to work with throughout the process. We really appreciated the attention to detail. I would definitely recommend them to anyone looking for landscaping or outdoor projects!",
    source: 'Google Review',
  },
  {
    name: 'Terri T.',
    rating: 5,
    date: '3 years ago',
    quote:
      'They took 4 days to turn my dirt yard into a wonderful oasis for us. The beautiful pavers, irrigation, and landscaping with plants were all completed to perfection. The crew worked hard every day on the job. The owner was communicative, constantly checking in to make sure everything was done as I wanted. The results are amazing. I highly recommend this family business. Perfection!',
    source: 'Google Review',
  },
  {
    name: 'Kay F.',
    rating: 5,
    date: '3 years ago',
    quote:
      "They did an amazing job. You took a jungle and made it beautiful. I'm truly satisfied. My dogs are so happy to have a yard and no more sharp rocks. If you're looking for a great landscaping company in the West Valley, these are your guys. The owner is great to work with and keeps you informed on every step of the job.",
    source: 'Google Review',
  },
]

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function cardStep(el: HTMLDivElement) {
    const card = el.querySelector('figure')
    return (card?.getBoundingClientRect().width ?? 320) + 24
  }

  function scrollByCard(direction: 1 | -1) {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: direction * cardStep(el), behavior: 'smooth' })
  }

  function scrollToCard(index: number) {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: index * cardStep(el), behavior: 'smooth' })
  }

  function updateActive() {
    const el = track.current
    if (!el) return
    setActive(Math.min(REVIEWS.length - 1, Math.round(el.scrollLeft / cardStep(el))))
  }

  return (
    <section id="reviews" className="bg-secondary/40 px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-medium">
                <span className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </span>
                <span className="text-lg text-foreground/70 sm:text-xl">4.8 on Google Reviews</span>
              </div>
            </Reveal>
            <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
              <RevealWords text="What our" />{' '}
              <span className="text-primary">
                <RevealWords text="clients say." delay={0.12} />
              </span>
            </h2>
            <HeadingAccent align="responsive" />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary variant-c:border-orange variant-c:text-orange-hover"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary variant-c:border-orange variant-c:text-orange-hover"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={track}
          onScroll={updateActive}
          tabIndex={0}
          role="region"
          aria-label="Google reviews"
          className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-[1.75rem] border border-border bg-card p-7 sm:w-[45%] lg:w-[calc((100%-3rem)/3)]"
            >
              <div className="flex items-center gap-0.5 text-accent" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-pretty text-lg font-medium leading-relaxed text-foreground/80">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <p className="font-display text-xl font-bold text-foreground">{r.name}</p>
                <p className="text-sm text-muted-foreground">
                  {r.source} · {r.date}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Position dots are shown on Variant A only */}
        <div role="group" aria-label="Choose a review" className="mt-6 hidden justify-center gap-2 variant-a:flex variant-d:flex">
          {REVIEWS.map((r, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToCard(i)}
              aria-label={`Go to review ${i + 1} of ${REVIEWS.length}`}
              aria-current={i === active}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-6 bg-lime shadow-[0_0_0_1px_rgb(19_36_25/0.35)] variant-d:bg-baby'
                  : 'w-2.5 bg-muted-foreground/30 hover:bg-lime-hover variant-d:hover:bg-baby-hover'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
