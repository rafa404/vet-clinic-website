import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { reviewSchema, type ReviewFormData } from '../../lib/schemas'
import { Textarea } from '../ui/Textarea'
import { Button } from '../ui/Button'

export default function ReviewForm() {
  const [preview, setPreview] = useState<ReviewFormData>()
  const {register, handleSubmit, formState: { errors }} = useForm<ReviewFormData>({
    resolver:zodResolver(reviewSchema), defaultValues:{name:'Sample visitor',rating:5},
  })
  if (preview) return <div role="status" className="space-y-5 break-words"><h2 className="text-2xl font-bold">Review preview</h2>
    <p>{preview.rating} of 5 stars</p><p>{preview.reviewText}</p><p>Nothing was posted.</p>
    <Button onClick={()=>setPreview(undefined)}>Edit review</Button></div>
  return <form className="space-y-5" autoComplete="off" onSubmit={handleSubmit(data=>setPreview(data))}>
    <label className="block">Rating
      <select className="ml-4 rounded-lg border p-2" {...register('rating',{valueAsNumber:true})}>
        {[5,4,3,2,1].map(value => <option key={value} value={value}>{value} of 5</option>)}
      </select>
    </label>
    <Textarea label="Sample review" rows={4} maxLength={1000} {...register('reviewText')} error={errors.reviewText?.message}/>
    <label className="block"><input type="checkbox" {...register('consent')}/> This is a fictional example.</label>
    {errors.consent && <p role="alert">{errors.consent.message}</p>}
    <Button type="submit">Preview review</Button>
  </form>
}
