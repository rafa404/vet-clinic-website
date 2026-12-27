import { expect, it } from 'vitest'
import { appointmentSchema, reviewSchema } from './schemas'
import { products } from '../data/products'
import { heroSlides } from '../data/heroSlides'
import { existsSync } from 'node:fs'

it('rejects dates in the past, even without browser validation', () => {
  expect(appointmentSchema.shape.preferredDate.safeParse('2001-02-03').success).toBe(false)
})
it('rejects whitespace-only reviews', () => {
  expect(reviewSchema.shape.reviewText.safeParse(' '.repeat(11)).success).toBe(false)
})
it('resolves every featured image locally', () => {
  expect(heroSlides.every(slide => existsSync('public' + slide.image))).toBe(true)
})
it('uses unique catalog references and nonnegative amounts', () => {
  expect(new Set(products.map(p => p.id)).size).toBe(products.length)
  expect(products.every(p => Number.isSafeInteger(p.price) && p.price >= 0)).toBe(true)
})
