import axios from 'axios'
import type { Task, CreateTaskInput, UpdateTaskInput, ApiResponse, TaskStats } from '../types/task'

//@ts-ignore
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
})

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// Task API functions
export const taskApi = {
  // Get all tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await api.get<ApiResponse<Task[]>>('/tasks')
    return response.data.data || []
  },

  // Create a new task
  createTask: async (input: CreateTaskInput): Promise<Task | null> => {
    const response = await api.post<ApiResponse<Task>>('/tasks', input)
    return response.data.data || null
  },

  // Update a task
  updateTask: async (id: string, input: UpdateTaskInput): Promise<Task | null> => {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}`, input);
    return response.data.data || null;
  },

  // Delete a task
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`)
    return
  },

  // Get task by ID (bonus)
  getTaskById: async (id: string): Promise<Task | null> => {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data || null;
  },

  // Get task statistics (bonus)
  getTaskStats: async (): Promise<TaskStats[]> => {
    const response = await api.get<ApiResponse<TaskStats[]>>('/tasks/stats')
    return response.data.data || []
  },
}

