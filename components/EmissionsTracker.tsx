import { useEmissions } from "../hooks/useEmissions"
import { EmissionCard } from "./EmissionCard"
import { EmissionForm } from "./EmissionForm"
import { useMemo } from "react"

export const EmissionsTracker = () => {
  const { emissions, loading, error, addEmission } = useEmissions()

  const totalCO2 = useMemo(() => {
    return emissions.reduce((acc, e) => acc + e.co2, 0)
  }, [emissions])

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">
        Dashboard de Emisiones
      </h1>

      <div className="bg-green-100 p-4 rounded-xl">
        <p className="font-semibold text-green-700">
          Total CO₂: {totalCO2} kg
        </p>
      </div>

      <EmissionForm onAdd={addEmission} />

      {loading && <p>Cargando datos...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && emissions.length === 0 && (
        <p>No hay datos disponibles</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {emissions.map((emission) => (
          <EmissionCard key={emission.id} emission={emission} />
        ))}
      </div>
    </div>
  )
}