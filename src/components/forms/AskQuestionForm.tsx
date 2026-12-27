import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { questionSchema, type QuestionFormData } from '../../lib/schemas'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'
import { Button } from '../ui/Button'

export default function AskQuestionForm() {
  const [preview, setPreview] = useState<QuestionFormData>()
  const { register, handleSubmit, formState: { errors } } = useForm<QuestionFormData>({
    resolver:zodResolver(questionSchema), defaultValues: {name:'Visitor',contact:'sample@example.invalid'},
  })
  if (preview) return <div role="status" className="space-y-5 break-words"><h2 className="text-2xl font-bold">Question preview</h2>
    <p>{preview.petSpecies} · {preview.category}</p><p>{preview.questionDetails}</p>
    <p>Nothing was sent.</p><Button onClick={()=> setPreview(undefined)}>Edit question</Button></div>
  return <form autoComplete="off" className="space-y-5" onSubmit={handleSubmit(data=>setPreview(data))}>
    <Select label="Species" {...register('petSpecies')}><option>Cat</option><option>Dog</option><option>Other</option></Select>
    <Select label="Category" {...register('category')}><option>First visit</option><option>Grooming</option><option>General</option></Select>
    <Textarea label="Example question" rows={4} maxLength={1000} placeholder="What should I bring for Pip’s first visit?" {...register('questionDetails')} error={errors.questionDetails?.message}/>
    <Button type="submit">Preview question</Button>
  </form>
}
