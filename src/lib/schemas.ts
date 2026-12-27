import { z } from 'zod'

// Use the interpreter so validation works without dynamic script execution.
z.config({ jitless: true })

export function localToday() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0,10)
}
export const appointmentSchema = z.object({
  ownerName: z.string().trim().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^(?:\+88)?01[3-9]\d{8}$/, 'Please enter a valid Bangladeshi mobile number (e.g. 01XXXXXXXXX)'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  petName: z.string().trim().min(1, 'Pet name is required'),
  species: z.string().trim().min(1, 'Please select a species'),
  petAge: z.string().trim().min(1, 'Please enter pet age'),
  serviceNeeded: z.string().trim().min(1, 'Please select a service'),
  preferredDate: z.iso.date().refine(value => value >= localToday(), 'Choose today or a future date'),
  preferredTime: z.string().trim().min(1, 'Please select a preferred time'),
  problemDescription: z.string().trim().max(1000).min(10, 'Please describe the problem in at least 10 characters'),
  urgencyLevel: z.enum(['routine', 'soon', 'urgent']),
  consent: z.literal(true, {
    error: 'Please confirm this is a demo',
  }),
})

export const visitPreviewSchema = appointmentSchema.omit({ ownerName: true, phone: true, email: true, petAge: true })
export type AppointmentFormData = z.infer<typeof visitPreviewSchema>

export const questionSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  contact: z.string().trim().min(5, 'Please enter a valid phone number or email'),
  petSpecies: z.string().trim().min(1, 'Please select a species'),
  category: z.string().trim().min(1, 'Please select a category'),
  questionDetails: z.string().trim().max(1000).min(10, 'Please provide more details (at least 10 characters)'),
})

export type QuestionFormData = z.infer<typeof questionSchema>

export const reviewSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  petName: z.string().optional().or(z.literal('')),
  rating: z.number().min(1, 'Please select a rating').max(5),
  reviewText: z.string().trim().max(1000).min(10, 'Review must be at least 10 characters'),
  consent: z.literal(true, {
    error: 'Please confirm this is a demo',
  }),
})

export type ReviewFormData = z.infer<typeof reviewSchema>

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^(?:\+88)?01[3-9]\d{8}$/, 'Please enter a valid Bangladeshi mobile number (e.g. 01XXXXXXXXX)'),
  deliveryAddress: z.string().trim().min(8, 'Please enter a delivery address'),
  area: z.string().trim().min(2, 'Please enter your area'),
  orderNotes: z.string().optional().or(z.literal('')),
  paymentMethod: z.literal('bkash-manual'),
  transactionId: z.string().regex(/^[a-zA-Z0-9]{10}$/, 'bKash Transaction ID must be a 10-character alphanumeric code'),
  senderBkashNumber: z.string().regex(/^(?:\+88)?01[3-9]\d{8}$/, 'Please enter a valid Bangladeshi mobile number for sender bKash number'),
})

export type CheckoutFormData = z.infer<typeof checkoutSchema>
