# 🥯 Changes Made (CRUD & Optimistic Updates)

### Backend Endpoints
- ✅ `POST /api/tasks`
1. Implemented CreateTaskSchema validation for create route
2. Updated API call inside index.js file with **createTask** function call and custom **errorHandler**
3. Added trim logic in **createTask** function
4. Added error in case if trimmed title is empty
5. On success return response with status 201 and createdTask object

- ✅ `PATCH /api/tasks/:id`
1. Implemented TaskParamsSchema validation for update route 
2. Implemented UpdateTaskSchema validation for update route
3. Updated API call inside index.js file with **updateTask** function call and custom **errorHandler**
4. Added trim logic on task update
5. Added error in case if trimmed title is empty
6. Added error in case if task with provided ID not found
7. On success return response with status 200 and updatedTask object

- ✅ `DELETE /api/tasks/:id`
1. Implemented TaskParamsSchema validation for delete route
2. Updated API call inside index.js file with **deleteTask** function call and custom **errorHandler**
3. Added error in case if task with provided ID not found
4. On success return response with status 204

- ✅ `GET /api/tasks/:id`
1. Implemented TaskParamsSchema validation for get route
2. Updated API call inside index.js file with **getTaskById** function call and custom **errorHandler**
3. Added error in case if task with provided ID not found
4. On success return response with status 200 and retrievedTask object

- ✅ `errorHandler`
1. Created custom function inside services.ts file
2. Receives error and response as an arguments and updated response with error messages and details

### Frontend Features
- ✅ Task Form
1. Updated **handleSubmit** function logic with trim value function and try/catch logic
2. added createTaskMutation call with trimmed value
3. Added success notification
4. Updated error handling notification with **getErrorMessage** function which correctly handles errors

- ✅ useCreateTask
1. Updated **useCreateTask** hook logic with a couple of functions
2. **onMutate** call cancelQueries, retrieve previous tasks, create mock optimistic task, set optimistic task to array
3. **onError** just set previousTasks array
4. **onSettled** call invalidateQueries with tasksList and with tasksStats
5. Removed **onSuccess** as it no longer needed

- ✅ useUpdateTask
1. Updated **useUpdateTask** hook logic with a couple of functions
2. **onMutate** call cancelQueries, retrieve previous tasks, add updates to oldTasks array for task with provided ID
3. **onError** just set previousTasks array
4. **onSettled** call invalidateQueries with tasksList and with tasksStats
5. Removed **onSuccess** as it no longer needed

- ✅ useDeleteTask
1. Updated **useDeleteTask** hook logic with a couple of functions
2. **onMutate** call cancelQueries, retrieve previous tasks, remove task with provided ID from array
3. **onError** just set previousTasks array
4. **onSettled** call invalidateQueries with tasksList and with tasksStats
5. Removed **onSuccess** as it no longer needed


