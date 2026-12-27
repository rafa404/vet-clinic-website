import { describe, expect, it } from 'vitest'

import { heroSlides } from '../data/heroSlides.ts'
import { products } from '../data/products.ts'
import { services } from '../data/services.ts'
import { formatTaka } from './format.ts'
import { checkoutSchema, appointmentSchema } from './schemas.ts'

describe('public site data', () => {
  it('keeps hero slides editable and routable', () => {
    expect(heroSlides).toHaveLength(3)
    expect(heroSlides.every((slide) => slide.image.startsWith('/images/hero/'))).toBe(true)
    expect(heroSlides.every((slide) => slide.ctaHref.startsWith('/'))).toBe(true)
  })

  it('keeps services price-free on the public website', () => {
    expect(services).toHaveLength(10)
    expect(services.every((service) => !('price' in service))).toBe(true)
  })

  it('formats product prices in Bangladeshi taka', () => {
    expect(products.length).toBeGreaterThan(0)
    expect(formatTaka(1250)).toBe('৳1,250')
  })
})

describe('checkout and appointment schemas', () => {

  it('validates correct bKash details', () => {
    const validData = {
      customerName: 'Sample Visitor',
      phone: '013'+'0'.repeat(8),
      deliveryAddress: 'Example building',
      area: 'West',
      orderNotes: '',
      paymentMethod: 'bkash-manual',
      transactionId: 'SAMPLE0001',
      senderBkashNumber: '013'+'0'.repeat(8),
    }
    const result = checkoutSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('rejects invalid phone numbers or transaction IDs', () => {
    const invalidData = {
      customerName: 'Sample Visitor',
      phone: '01',
      deliveryAddress: 'Example building',
      area: 'West',
      orderNotes: '',
      paymentMethod: 'bkash-manual',
      transactionId: 'short',
      senderBkashNumber: '000',
    }
    const result = checkoutSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      expect(fieldErrors.phone).toBeDefined()
      expect(fieldErrors.transactionId).toBeDefined()
      expect(fieldErrors.senderBkashNumber).toBeDefined()
    }
  })
})
