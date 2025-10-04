import { TaskData } from './data.js';
import {CreateTaskInput, UpdateTaskInput, TaskResponse, ApiResponse} from '../types/index.js';
import {ZodError} from 'zod';
import {Response} from 'express';

/**
 * Business logic layer for tasks
 * Handles validation, transformations, and business rules
 */
export class TaskServices {
  private taskData: TaskData;

  constructor() {
    this.taskData = new TaskData();
  }

  /**
   * Get all tasks
   */
  async getAllTasks(): Promise<TaskResponse[]> {
    const tasks = await this.taskData.findAll();
    return tasks.map(task => this.formatTaskResponse(task));
  }

  /**
   * Create a new task
   */
  async createTask(data: CreateTaskInput): Promise<TaskResponse> {
    const trimmedTitle = data.title.trim();
    if (!trimmedTitle) {
      throw new Error('Task title cannot be empty.');
    }

    const trimmedData = {
      ...data,
      title: trimmedTitle
    };

    const createdTask = await this.taskData.create(trimmedData);
    return this.formatTaskResponse(createdTask);
  }

  /**
   * Get task by ID
   */
  async getTaskById(id: string): Promise<TaskResponse> {
    const task = await this.taskData.findById(id);
    if (!task) {
      throw new Error(`Task with ID ${id} not found.`);
    }

    return this.formatTaskResponse(task);
  }

  /**
   * Update a task
   */
  async updateTask(id: string, updates: UpdateTaskInput): Promise<TaskResponse> {
    const validatedUpdates = { ...updates };
    if (validatedUpdates.title) {
      const trimmedTitle = validatedUpdates.title.trim();
      if (!trimmedTitle) {
        throw new Error('Task title cannot be empty.');
      }
      validatedUpdates.title = trimmedTitle;
    }

    const updatedTask = await this.taskData.updateById(id, validatedUpdates);
    if (!updatedTask) {
      throw new Error(`Task with ID ${id} not found.`);
    }

    return this.formatTaskResponse(updatedTask);
  }

  /**
   * Delete a task
   */
  async deleteTask(id: string): Promise<void> {
    const deletedTask = await this.taskData.deleteById(id);
    if (!deletedTask) {
      throw new Error(`Task with ID ${id} not found.`);
    }
    return;
  }

  /**
   * Get task statistics
   */
  async getTaskStats(): Promise<{ status: string; count: number }[]> {
    return await this.taskData.getStats();
  }

  /**
   * Check if tasks exist (for health check)
   */
  async hasAnyTasks(): Promise<boolean> {
    const count = await this.taskData.count();
    return count > 0;
  }

  /**
   * Function of API error handling
   */
  errorHandler(error: unknown, res: Response<ApiResponse>) {
    if (error instanceof ZodError) {
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.errors[0].message
      });
      return;
    }
    if (error instanceof Error) {
      res.status(404).json({
        success: false,
        error: 'Error',
        details: error.message
      });
      return;
    }
  }

  /**
   * Format task for API response
   */
  private formatTaskResponse(task: any): TaskResponse {
    return {
      id: task._id.toString(),
      title: task.title,
      status: task.status,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}

