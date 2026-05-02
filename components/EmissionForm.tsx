import { useState } from "react"
import { Emission } from "../hooks/useEmissions"

interface Props {
  onAdd: (data: Omit<Emission, "id">) => void
}

export const EmissionForm = ({ onAdd }: Props) => {
  const [source, setSource] = useState("")
  const [category, setCategory] =
    useState<Emission["category"]>("Transporte")
  const [co2, setCo2] = useState(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!source || co2 <= 0) return

    onAdd({ source, category, co2 })

    // reset
    setSource("")
    setCategory("Transporte")
    setCo2(0)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-2xl shadow-md space-y-3"
    >
      <h2 className="font-semibold text-gray-700">
        Nueva Emisión
      </h2>

      <input
        className="border p-2 w-full rounded"
        placeholder="Fuente"
        value={source}
        onChange={(e) => setSource(e.target.value)}
        required
      />

      <select
        className="border p-2 w-full rounded"
        value={category}
        onChange={(e) =>
          setCategory(e.target.value as Emission["category"])
        }
      >
        <option value="Transporte">Transporte</option>
        <option value="Energía">Energía</option>
        <option value="Residuos">Residuos</option>
      </select>

      <input
        type="number"
        className="border p-2 w-full rounded"
        placeholder="CO₂"
        value={co2}
        onChange={(e) => setCo2(Number(e.target.value))}
        required
      />

      <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Agregar
      </button>
    </form>
  )
}