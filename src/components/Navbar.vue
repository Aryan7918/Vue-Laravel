<template>
  <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo/Brand -->
        <div class="flex items-center">
          <RouterLink to="/" class="text-xl font-bold text-gray-800"> MyApp </RouterLink>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-4">
          <RouterLink
            to="/"
            class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
          >
            Home
          </RouterLink>

          <!-- Show Dashboard link only when authenticated -->
          <RouterLink
            v-if="authStore.isAuthenticated"
            to="/dashboard"
            class="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
          >
            Dashboard
          </RouterLink>
        </div>

        <!-- Auth Buttons -->
        <div class="flex items-center space-x-4">
          <!-- Show when user is NOT authenticated -->
          <div v-if="!authStore.isAuthenticated" class="flex space-x-2">
            <RouterLink
              to="/login"
              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-200"
            >
              Login
            </RouterLink>
            <RouterLink
              to="/signup"
              class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md text-sm font-medium transition duration-200"
            >
              Signup
            </RouterLink>
          </div>

          <!-- Show when user IS authenticated -->
          <div v-else class="flex items-center space-x-4">
            <div class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span class="text-white text-sm font-semibold">
                  {{ authStore.user?.name?.charAt(0).toUpperCase() }}
                </span>
              </div>
              <span class="text-gray-700 text-sm"> Hello, {{ authStore.user?.name }} </span>
            </div>
            <button
              @click="handleLogout"
              class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from "@/stores/auth"
import { useRouter, RouterLink } from "vue-router"

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  await authStore.logout()
  router.push("/")
}
</script>
