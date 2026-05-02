import { Emission } from "../hooks/useEmissions"

interface Props {
  emission: Emission
}

export const EmissionCard = ({ emission }: Props) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 border hover:shadow-lg transition">
      <h3 className="text-lg font-bold text-gray-800">
        {emission.source}
      </h3>

      <p className="text-sm text-gray-500">
        {emission.category}
      </p>

      <p className="text-xl font-semibold text-green-600 mt-2">
        {emission.co2} kg CO₂
      </p>
    </div>
  )
}