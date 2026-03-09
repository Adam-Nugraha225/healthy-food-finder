import { foods } from "../../data/foods"

interface Props {
  params: {
    id: string
  }
}

export default function DetailPage({ params }: Props) {

  const food = foods.find(
    (item) => item.id === Number(params.id)
  )

  if (!food) {
    return <p>Data tidak ditemukan</p>
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <article className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <header>
          <h1 className="text-3xl font-bold mb-4">
            {food.name}
          </h1>
        </header>

        <img
          src={food.image}
          alt={food.name}
          className="w-full rounded-lg"
        />

        <section className="mt-4">
          <h2 className="text-xl font-semibold">
            Deskripsi
          </h2>

          <p className="text-gray-600">
            {food.description}
          </p>
        </section>

        <section className="mt-4">
          <h2 className="text-xl font-semibold">
            Manfaat
          </h2>

          <p className="text-gray-600">
            {food.benefit}
          </p>
        </section>

      </article>

    </main>
  )
}