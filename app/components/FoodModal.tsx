"use client"

import { Food } from "../data/foods"

interface Props {
  food: Food | null
  onClose: () => void
}

export default function FoodModal({ food, onClose }: Props) {

  if (!food) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl max-w-lg w-full p-6 relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 text-xl"
        >
          ✕
        </button>

        <img
          src={food.image}
          alt={food.name}
          className="w-full h-60 object-cover rounded-lg"
        />

        <h2 className="text-2xl font-bold text-blue-200 mt-4">
          {food.name}
        </h2>

        <p className="text-gray-600 mt-2">
          {food.description}
        </p>

        <div className="mt-4">
          <h3 className="font-semibold text-blue-200">
            Manfaat
          </h3>

          <p className="text-gray-600">
            {food.benefit}
          </p>
        </div>

      </div>

    </div>
  )
}