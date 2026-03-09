export interface Food {
  id: number
  name: string
  description: string
  benefit: string
  image: string
}

export const foods: Food[] = [
  {
    id: 1,
    name: "Salad Sayur",
    description: "Salad sehat dengan sayuran segar.",
    benefit: "Baik untuk pencernaan dan menjaga berat badan.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  },
  {
    id: 2,
    name: "Smoothie Buah",
    description: "Minuman sehat dari buah segar.",
    benefit: "Mengandung vitamin dan antioksidan tinggi.",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625"
  },
  {
    id: 3,
    name: "Oatmeal",
    description: "Sarapan sehat kaya serat.",
    benefit: "Menjaga kesehatan jantung.",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf"
  }
]