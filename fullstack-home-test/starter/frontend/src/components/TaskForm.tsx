import React from 'react'
import { Group, TextInput, Button, Alert } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import {IconPlus, IconAlertCircle, IconCheck} from '@tabler/icons-react'
import { useCreateTask } from '../hooks/useTasks'
import {AxiosError} from 'axios';

/**
 * Form component for creating new tasks
 */
export const TaskForm: React.FC = () => {
  const createTaskMutation = useCreateTask()
  
  const form = useForm({
    initialValues: {
      title: '',
    },
    validate: {
      title: (value) => {
        const trimmedValue = value.trim()
        if (trimmedValue.length === 0) {
          return 'Task title cannot be empty'
        }
        if (trimmedValue.length > 200) {
          return 'Task title cannot exceed 200 characters'
        }
        return null
      },
    },
  })

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof AxiosError) {
      const serverDetails = error.response?.data?.details;
      return serverDetails
        ? `Validation error: ${serverDetails}`
        : (error.message || 'Request failed without specific details.');
    }

    if (error instanceof Error) {
      return error.message;
    }

    return String(error);
  };

  const handleSubmit = async (values: { title: string }) => {
    const trimmedTitle = values.title.trim()

    try {
      await createTaskMutation.mutateAsync({ title: trimmedTitle })

      notifications.show({
        title: 'Task Created!',
        message: 'The new task has been added successfully.',
        color: 'green',
        icon: <IconCheck size={16} />,
      })
      form.reset()
    } catch (error: unknown) {
      notifications.show({
        title: 'Creation Failed',
        message: `Could not create task: ${getErrorMessage(error)}`,
        color: 'red',
        icon: <IconAlertCircle size={16} />,
      })
    }
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Group gap="md">
        <TextInput
          placeholder="Add a new task..."
          {...form.getInputProps('title')}
          flex={1}
          disabled={createTaskMutation.isPending}
          maxLength={200}
        />
        <Button
          type="submit"
          loading={createTaskMutation.isPending}
          leftSection={<IconPlus size={16} />}
          disabled={!form.values.title.trim()}
        >
          Add Task
        </Button>
      </Group>
      
      {/* Error message */}
      {createTaskMutation.error && (
        <Alert
          icon={<IconAlertCircle size={16} />}
          color="red"
          mt="md"
          title="Failed to create task"
        >
          {getErrorMessage(createTaskMutation.error)}
        </Alert>
      )}
    </form>
  )
}