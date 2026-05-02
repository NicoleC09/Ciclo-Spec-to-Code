import { useEffect, useState, useCallback } from "react"

export interface Emission {
  id: string
  source: string
  category: "Transporte" | "Energía" | "Residuos"
  co2: number
}

// 🔥 Datos simulados
const mockData: Emission[] = [
  {
    id: "1",
    source: "Flota de vehículos",
    category: "Transporte",
    co2: 120,
  },
  {
    id: "2",
    source: "Consumo eléctrico",
    category: "Energía",
    co2: 300,
  },
  {
    id: "3",
    source: "Desechos industriales",
    category: "Residuos",
    co2: 80,
  },
]

export const useEmissions = () => {
  const [emissions, setEmissions] = useState<Emission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchEmissions = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // ⏳ Simula delay de API
      await new Promise((res) => setTimeout(res, 1000))

      setEmissions(mockData)
    } catch (err: any) {
      setError("Error al cargar datos")
    } finally {
      setLoading(false)
    }
  }, [])

  const addEmission = useCallback(
    async (newEmission: Omit<Emission, "id">) => {
      try {
        setError(null)

        // ⏳ Simula delay
        await new Promise((res) => setTimeout(res, 500))

        const newItem: Emission = {
          id: crypto.randomUUID(),
          ...newEmission,
        }

        setEmissions((prev) => [newItem, ...prev])
      } catch {
        setError("Error al agregar emisión")
      }
    },
    []
  )

  useEffect(() => {
    fetchEmissions()
  }, [fetchEmissions])

  return {
    emissions,
    loading,
    error,
    addEmission,
  }
}