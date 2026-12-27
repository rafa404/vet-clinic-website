import { Bone, Cat, Dog, Droplet, HeartPulse, Milk, PawPrint, Soup } from 'lucide-react'
export function ImagePlaceholder({text, className}: {type:'product'; text:string; className?:string}) {
  const Icon = /Cat/.test(text)? Cat : /Dog/.test(text)? Dog : /Bowl/.test(text)? Soup : /Shampoo/.test(text)? Droplet :
    /Syrup/.test(text)? Milk : /Tablet/.test(text)? HeartPulse : /Leash/.test(text)? Bone : PawPrint
  return <div className={'grid place-items-center bg-brand-teal-100 text-brand-teal-800 '+className}><Icon className="h-1/2 max-h-24 w-1/2" strokeWidth={1.4} aria-hidden /></div>
}
export default ImagePlaceholder
