import { defineStore } from "pinia"
import { ref, computed } from "vue"

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null)
  const token = ref(localStorage.getItem("token"))
  const isLoading = ref(false)

  const isAuthenticated = computed(() => !!token.value)
  const currentUser = computed(() => user.value)

  // Laravel API base URL

  const register = async (userData) => {
    isLoading.value = true
    try {
      const response = await fetch(`api/signup`, {
        method: "POST",
        body: JSON.stringify(userData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Registration failed")
      }

      // Store token and user data
      token.value = data.access_token
      user.value = data.user
      localStorage.setItem("token", data.access_token)

      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  const login = async (credentials) => {
    isLoading.value = true
    try {
      const response = await fetch(`api/login`, {
        method: "POST",
        body: JSON.stringify(credentials),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Login failed")
      }

      // Store token and user data
      token.value = data.access_token
      user.value = data.user
      localStorage.setItem("token", data.access_token)

      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.errors }
    } finally {
      isLoading.value = false
    }
  }

  const logout = async () => {
    try {
      await fetch(`api/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      user.value = null
      token.value = null
      localStorage.removeItem("token")
    }
  }

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    currentUser,
    register,
    login,
    logout,
  }
})
