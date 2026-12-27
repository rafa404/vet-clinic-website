import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { visitPreviewSchema, localToday, type AppointmentFormData } from '../../lib/schemas'
import { Select } from '../ui/Select'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Button } from '../ui/Button'
import { services } from '../../data/services'

export default function AppointmentForm() {
  const [preview, setPreview] = useState<AppointmentFormData>()
  const { register, handleSubmit, formState: { errors } } = useForm<AppointmentFormData>({
    resolver: zodResolver(visitPreviewSchema),
    defaultValues: { petName:'Pip', species:'Cat',
      problemDescription:'A first checkup for Pip.', urgencyLevel:'routine' },
  })
  if (preview) return <div role="status" className="space-y-5">
    <h2 className="text-2xl font-bold">Visit preview</h2>
    <p>{preview.petName} · {preview.serviceNeeded} · {preview.preferredDate} · {preview.preferredTime}</p>
    <p>Nothing was sent or booked.</p>
    <Button onClick={() => setPreview(undefined)}>Edit example</Button>
  </div>
  return <form autoComplete="off" noValidate className="space-y-5" onSubmit={handleSubmit(data => setPreview(data))}>
    <div className="grid gap-5 sm:grid-cols-2">
      <Select label="Sample pet" {...register('petName')}><option>Pip</option><option>Scout</option></Select>
      <Select label="Species" {...register('species')}><option>Cat</option><option>Dog</option><option>Rabbit</option><option>Bird</option></Select>
      <Select label="Service" {...register('serviceNeeded')} error={errors.serviceNeeded?.message}>
        <option value="">Choose a service</option>{services.map(s=><option key={s.id}>{s.title}</option>)}
      </Select>
      <Select label="Visit type" {...register('urgencyLevel')}><option value="routine">Routine</option><option value="soon">Soon</option><option value="urgent">Urgent example</option></Select>
      <Input label="Preferred date" type="date" min={localToday()} {...register('preferredDate')} error={errors.preferredDate?.message}/>
      <Select label="Time" {...register('preferredTime')} error={errors.preferredTime?.message}><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></Select>
    </div>
    <Textarea rows={3} label="Example reason for the visit" maxLength={1000} {...register('problemDescription')} error={errors.problemDescription?.message}/>
    <label className="block"><input type="checkbox" {...register('consent')}/> I understand this is a simulation.</label>
    {errors.consent && <p role="alert">{errors.consent.message}</p>}
    <Button type="submit">Preview visit</Button>
  </form>
}
