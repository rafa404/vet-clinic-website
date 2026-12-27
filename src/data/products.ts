export type ProductCategory =
  | 'Pet Food'
  | 'Medicine'
  | 'Vaccine Support Items'
  | 'Grooming'
  | 'Accessories'
  | 'Supplements'
  | 'Basic Pet Needs'

export type StockStatus = 'In stock' | 'Limited stock' | 'Request only' | 'Out of stock'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  description: string
  price: number
  stockStatus: StockStatus
}

export const productCategories: ProductCategory[] = [
  'Pet Food',
  'Medicine',
  'Vaccine Support Items',
  'Grooming',
  'Accessories',
  'Supplements',
  'Basic Pet Needs',
]

export const products: Product[] = [
  {
    id: 'premium-cat-food-1kg',
    name: 'Premium Cat Food 1kg',
    category: 'Pet Food',
    description: 'Balanced dry food support for adult cats. Confirm suitability with the clinic.',
    price: 950,
    stockStatus: 'In stock',
  },
  {
    id: 'premium-dog-food-1kg',
    name: 'Premium Dog Food 1kg',
    category: 'Pet Food',
    description: 'Daily nutrition support for dogs. Final recommendation depends on age and health.',
    price: 1050,
    stockStatus: 'In stock',
  },
  {
    id: 'deworming-tablet',
    name: 'Deworming Tablet',
    category: 'Medicine',
    description: 'Dose must be confirmed by a veterinarian based on species, weight, and health status.',
    price: 180,
    stockStatus: 'Request only',
  },
  {
    id: 'pet-shampoo',
    name: 'Pet Shampoo',
    category: 'Grooming',
    description: 'Gentle coat cleaning support for routine grooming and hygiene.',
    price: 420,
    stockStatus: 'Limited stock',
  },
  {
    id: 'vitamin-syrup',
    name: 'Vitamin Syrup',
    category: 'Supplements',
    description: 'Supplement request for pets after clinic review and owner guidance.',
    price: 360,
    stockStatus: 'Request only',
  },
  {
    id: 'pet-collar',
    name: 'Pet Collar',
    category: 'Accessories',
    description: 'Adjustable basic collar for cats and small dogs.',
    price: 260,
    stockStatus: 'In stock',
  },
  {
    id: 'food-bowl',
    name: 'Food Bowl',
    category: 'Basic Pet Needs',
    description: 'Easy-clean feeding bowl for daily food or water use.',
    price: 220,
    stockStatus: 'In stock',
  },
  {
    id: 'leash',
    name: 'Leash',
    category: 'Accessories',
    description: 'Basic walking leash for safer outdoor movement.',
    price: 340,
    stockStatus: 'Limited stock',
  },
]
