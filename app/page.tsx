"use client"

import { useState } from "react"
import FoodCard from "./components/FoodCard"
import FoodModal from "./components/FoodModal"
import { foods, Food } from "./data/foods"

export default function Home() {

  const [selectedFood, setSelectedFood] = useState<Food | null>(null)

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <header className="text-center mb-12">

        <h1 className="text-5xl font-bold text-green-600">
          Healthy Food Finder
        </h1>

        <p className="text-gray-600 mt-3">
          Temukan inspirasi makanan sehat setiap hari
        </p>

      </header>

      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            onClick={setSelectedFood}
          />
        ))}

      </section>

      <FoodModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
      />

      <footer className="text-center mt-16 text-gray-500">
        © 2026 Healthy Food Finder
      </footer>

    </main>
  )
}