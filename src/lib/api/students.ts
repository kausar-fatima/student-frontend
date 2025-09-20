import axios from "axios"
import type { Student } from "@/types/student"

const API_BASE_URL = "https://student-backend-dhzg.onrender.com"

export const studentsApi = {
  // Get all students
  getAll: async (): Promise<Student[]> => {
    const response = await axios.get(`${API_BASE_URL}/api/students`)
    return response.data
  },

  // Create a new student
  create: async (formData: FormData): Promise<Student> => {
    const response = await axios.post(`${API_BASE_URL}/api/students`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },

  // Update an existing student
  update: async (id: string, formData: FormData): Promise<Student> => {
    const response = await axios.put(`${API_BASE_URL}/api/students/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },

  // Delete a student
  delete: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/api/students/${id}`)
  },
}
