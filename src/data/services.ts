import type { LucideIcon } from 'lucide-react'
import {
  AlertTriangle,
  Bug,
  FileText,
  HeartHandshake,
  Scissors,
  Sparkles,
  Stethoscope,
  Syringe,
  TestTube,
  UtensilsCrossed,
} from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'general-consultation',
    title: 'General Consultation',
    description: 'Clinical checkups, health assessment, and treatment planning for common pet concerns.',
    icon: Stethoscope,
  },
  {
    id: 'vaccination',
    title: 'Vaccination',
    description: 'Age-appropriate vaccination guidance for puppies, kittens, adult pets, and boosters.',
    icon: Syringe,
  },
  {
    id: 'deworming',
    title: 'Deworming',
    description: 'Parasite prevention guidance based on species, age, weight, and health condition.',
    icon: Bug,
  },
  {
    id: 'prescription-medicine',
    title: 'Prescription & Medicine Guidance',
    description: 'Safe medicine support with dose and use instructions confirmed by the veterinarian.',
    icon: FileText,
  },
  {
    id: 'pet-food-nutrition',
    title: 'Pet Food & Nutrition Support',
    description: 'Food selection and daily nutrition guidance for different ages and health needs.',
    icon: UtensilsCrossed,
  },
  {
    id: 'surgery-consultation',
    title: 'Surgery Consultation',
    description: 'Pre-surgical advice, case review, and referral planning when advanced care is needed.',
    icon: Scissors,
  },
  {
    id: 'lab-test-guidance',
    title: 'Lab Test Guidance',
    description: 'Diagnostic test guidance and next-step planning for pets who need additional evaluation.',
    icon: TestTube,
  },
  {
    id: 'grooming-guidance',
    title: 'Grooming Guidance',
    description: 'Coat care, skin care, nail care, and hygiene advice for comfortable daily care.',
    icon: Sparkles,
  },
  {
    id: 'emergency-advice-referral',
    title: 'Emergency Advice / Referral',
    description: 'Urgency guidance and referral direction for cases that need immediate attention.',
    icon: AlertTriangle,
  },
  {
    id: 'community-animal-care',
    title: 'Community Animal Care Guidance',
    description: 'Humane care guidance for community animals, rescue situations, and welfare concerns.',
    icon: HeartHandshake,
  },
]
