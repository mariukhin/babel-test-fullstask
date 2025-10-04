import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { taskApi } from '../lib/api'
import { queryKeys } from '../lib/queryKeys'
import type { CreateTaskInput, UpdateTaskInput, Task } from '../types/task'

/**
 * Hook to fetch all tasks
 */
export const useTasks = () => {
  return useQuery({
    queryKey: queryKeys.tasksList(),
    queryFn: taskApi.getTasks,
    staleTime: 30 * 1000, // 30 seconds
  })
}

/**
 * Hook to create a new task with optimistic updates
 */
export const useCreateTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: taskApi.createTask,
    async onMutate(newTaskData) {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasksList() })
      const previousTasks = queryClient.getQueryData(queryKeys.tasksList())
      const optimisticTask = {
        ...newTaskData,
        id: Math.random().toString(36).substring(2, 9),
        title: 'New Task',
        status: 'open',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }

      queryClient.setQueryData(queryKeys.tasksList(), (old) =>
        old ? [optimisticTask, ...old] : [optimisticTask]
      )

      return { previousTasks }
    },
    onError: (_err, _newTaskData, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(queryKeys.tasksList(), context.previousTasks)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksList() })
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksStats() })
    },
  })
}

/**
 * Hook to update a task with optimistic updates
 */
export const useUpdateTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: UpdateTaskInput }) =>
      taskApi.updateTask(id, updates),
    async onMutate({ id, updates }): Promise<UpdateTaskContext> {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasksList() })
      const previousTasks = queryClient.getQueryData<Task[]>(queryKeys.tasksList())

      queryClient.setQueryData<Task[]>(queryKeys.tasksList(), (oldTasks) => {
        if (oldTasks) {
          return oldTasks.map((task) => {
            return task.id === id
              ? { ...task, ...updates }
              : task
          })
        }
        return []
      })

      return { previousTasks }
    },

    onError: (err, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(queryKeys.tasksList(), context.previousTasks)
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksList() })
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksStats() })
    },
  })
}

/**
 * Hook to delete a task with optimistic updates
 */
export const useDeleteTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: taskApi.deleteTask,
    async onMutate(taskId) {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasksList() })
      const previousTasks = queryClient.getQueryData<Task[]>(queryKeys.tasksList())

      queryClient.setQueryData<Task[]>(queryKeys.tasksList(), (oldTasks) => {
        if (oldTasks) {
          return oldTasks.filter(task => task.id !== taskId)
        }
        return []
      })
      return { previousTasks }
    },

    onError: (err, taskId, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(queryKeys.tasksList(), context.previousTasks)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksList() })
      queryClient.invalidateQueries({ queryKey: queryKeys.tasksStats() })
    },
  })
}

/**
 * Hook to fetch task statistics (bonus feature)
 */
export const useTaskStats = () => {
  return useQuery({
    queryKey: queryKeys.tasksStats(),
    queryFn: taskApi.getTaskStats,
    staleTime: 60 * 1000, // 1 minute
  })
}

