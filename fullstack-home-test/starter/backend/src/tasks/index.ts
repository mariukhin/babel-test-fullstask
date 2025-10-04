import { Router, Request, Response, NextFunction } from 'express';
import { TaskServices } from './services.js';
import { 
  CreateTaskSchema, 
  UpdateTaskSchema, 
  TaskParamsSchema,
  ApiResponse 
} from '../types/index.js';

const router = Router();
const taskServices = new TaskServices();

/**
 * GET /api/tasks/stats
 * Get task statistics
 */
router.get('/stats', async (
  _req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await taskServices.getTaskStats();
    
    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/tasks
 * Get all tasks
 */
router.get('/', async (
  _req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const tasks = await taskServices.getAllTasks();
    
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/tasks
 * Create a new task
 */
router.post('/', async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const validatedData = CreateTaskSchema.parse(req.body);
    const createdTask = await taskServices.createTask(validatedData);
    res.status(201).json({
      success: true,
      data: createdTask,
    });
  } catch (error) {
    taskServices.errorHandler(error, res);
    next(error);
  }
});

/**
 * GET /api/tasks/:id
 * Get a specific task
 */
router.get('/:id', async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = TaskParamsSchema.parse(req.params);
    const task = await taskServices.getTaskById(id);
    res.status(200).json({
      success: true,
      data: task,
    });

  } catch (error) {
    taskServices.errorHandler(error, res);
    next(error);
  }
});

/**
 * PATCH /api/tasks/:id
 * Update a task
 */
router.patch('/:id', async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = TaskParamsSchema.parse(req.params);
    const validatedData = UpdateTaskSchema.parse(req.body);
    const updatedTask = await taskServices.updateTask(id, validatedData);

    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    taskServices.errorHandler(error, res);
    next(error);
  }
});

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
router.delete('/:id', async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = TaskParamsSchema.parse(req.params);
    await taskServices.deleteTask(id);

    res.status(204).end();
  } catch (error) {
    taskServices.errorHandler(error, res);
    next(error);
  }
});


export { router as taskRoutes };

