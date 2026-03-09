"use client"

import { Food } from "../data/foods"

interface Props {
  food: Food
  onClick: (food: Food) => void
}

export default function FoodCard({ food, onClick }: Props) {
  return (
    <article
      onClick={() => onClick(food)}
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition cursor-pointer"
    >
      <img
        src={food.image}
        alt={food.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800">
          {food.name}
        </h2>

        <p className="text-gray-600 text-sm mt-2">
          {food.description}
        </p>

        <button className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
          Lihat Detail
        </button>

      </div>
    </article>
  )
}