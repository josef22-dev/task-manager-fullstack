import { useState } from "react"
import api from "../services/api"

export default function useAuth() {
  const [loading, setLoading] = useState(false)

  async function login(email, password) {
    try {
      setLoading(true)
      const { data } = await api.post("/login", { email, password })
      localStorage.setItem("token", data.token)
    } finally {
      setLoading(false)
    }
  }

  async function register(name, email, password) {
    try {
      setLoading(true)
      await api.post("/register", { name, email, password })
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem("token")
  }

  return { login, register, logout, loading }
}
