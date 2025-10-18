<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="max-w-md w-full bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-center mb-6">SignUp</h2>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <input
            v-model="form.name"
            type="text"
            placeholder="Full Name"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <input
            v-model="form.email"
            type="email"
            placeholder="Email Address"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <input
            v-model="form.password"
            type="password"
            placeholder="Password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
        </div>

        <div>
          <input
            v-model="form.password_confirmation"
            type="password"
            placeholder="Confirm Password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p v-if="errors.password_confirmation" class="text-red-500 text-sm mt-1">
            {{ errors.password_confirmation }}
          </p>
        </div>

        <button
          type="submit"
          :disabled="authStore.isLoading"
          class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {{ authStore.isLoading ? "Creating Account..." : "Register" }}
        </button>

        <p
          v-if="message"
          class="text-center mt-4"
          :class="messageType === 'error' ? 'text-red-500' : 'text-green-500'"
        >
          {{ message }}
        </p>

        <p class="text-center mt-4">
          Already have an account?
          <RouterLink to="/login" class="text-blue-600 hover:underline">Login here </RouterLink>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue"
import { useAuthStore } from "@/stores/auth"
import { useRouter } from "vue-router"

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
})

const errors = ref({})
const message = ref("")
const messageType = ref("")

const validateForm = () => {
  errors.value = {}

  if (!form.name.trim()) errors.value.name = "Name is required"
  if (!form.email) errors.value.email = "Email is required"
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.value.email = "Invalid email format"

  if (!form.password) errors.value.password = "Password is required"
  else if (form.password.length < 8)
    errors.value.password = "Password must be at least 8 characters"

  if (!form.password_confirmation) errors.value.password_confirmation = "Please confirm password"
  else if (form.password !== form.password_confirmation)
    errors.value.password_confirmation = "Passwords do not match"

  return Object.keys(errors.value).length === 0
}

const handleRegister = async () => {
  if (!validateForm()) return

  const result = await authStore.register({
    name: form.name,
    email: form.email,
    password: form.password,
    password_confirmation: form.password_confirmation,
  })

  if (result.success) {
    message.value = "Registration successful! Redirecting..."
    messageType.value = "success"
    setTimeout(() => {
      router.push("/dashboard")
    }, 2000)
  } else {
    message.value = result.error
    messageType.value = "error"
  }
}
</script>
