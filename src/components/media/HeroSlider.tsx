import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../../data/heroSlides'

export default function HeroSlider() {
  const [index, select] = useState(0)
  const slide = heroSlides[index]
  return <section className="bg-brand-teal-50" aria-label="Featured activities" aria-roledescription="carousel">
    <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-8 md:grid-cols-2 lg:gap-14 lg:px-10 lg:py-16">
      <div>
        <div aria-live="polite">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">{slide.title}</h1>
          <p className="my-6 max-w-md text-base leading-relaxed text-navy-700 lg:text-lg">{slide.detail}</p>
          <Link className="demo-action" to={slide.ctaHref}>{slide.action}</Link>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button className="step" aria-label="Previous slide" onClick={() => select((index + heroSlides.length - 1) % heroSlides.length)}><ChevronLeft /></button>
          <span className="text-sm font-bold">{index+1} of {heroSlides.length}</span>
          <button className="step" aria-label="Next slide" onClick={() => select((index+1) % heroSlides.length)}><ChevronRight /></button>
        </div>
      </div>
      <img className="w-full rounded-[2rem]" src={import.meta.env.BASE_URL + slide.image.slice(1)} width="1536" height="1024" alt="A golden dog and a kitten looking at each other" />
    </div>
  </section>
}
