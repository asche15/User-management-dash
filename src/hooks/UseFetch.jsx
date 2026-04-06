import axios from "axios"
import { useEffect, useMemo, useState } from "react"

const useFetch = ({ searchValue = "", role = "", status = "" } = {}) => {
  const [rawDatas, setRawDatas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDatas = async () => {
      try {
        setLoading(true)
        const response = await axios.get("http://localhost:3000/data")
        setRawDatas(response.data ?? [])
        setError(null)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDatas()
  }, [])

  const normalizedSearch = searchValue.trim().toLowerCase()

  const datas = useMemo(() => {
    return rawDatas.filter((data) => {
      const matchesSearch = !normalizedSearch || data.name.toLowerCase().includes(normalizedSearch)
      const matchesRole = !role || data.role === role
      const matchesStatus = !status || data.status === status

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [rawDatas, normalizedSearch, role, status])

  return { datas, loading, error, totalCount: rawDatas.length }
}

export default useFetch
