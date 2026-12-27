import { Link } from 'react-router-dom'
import HeroSlider from '../components/media/HeroSlider'
import { services } from '../data/services'
import PageMeta from '../components/PageMeta'
export function HomePage() {
  return <>
    <PageMeta title="Fern & Paw | Veterinary website demo" description="Try a visit with a fictional pet."/>
    <HeroSlider/>
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-3xl font-extrabold">Common visits</h2>
        <Link className="font-bold text-brand-teal-800 underline" to="/services">All services</Link>
      </div>
      <div className="my-8 grid gap-8 sm:grid-cols-3">
        {services.slice(0,3).map(({id,icon:Icon,title,description}) =>
          <div key={id}><Icon size={34} className="mb-4 text-brand-teal-700" aria-hidden/><h3 className="mb-2 text-lg font-bold">{title}</h3><p>{description}</p></div>)}
      </div>
      <div className="flex flex-wrap gap-5 border-t border-navy-100 pt-7 font-bold text-brand-teal-900 underline">
        <Link to="/ask-question">Try the question form</Link><Link to="/store">Explore the sample store</Link><Link to="/reviews">Read example reviews</Link>
      </div>
    </section>
  </>
}
