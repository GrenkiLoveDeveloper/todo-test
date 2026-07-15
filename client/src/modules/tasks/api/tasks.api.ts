import axios from '@/plugins/axios';
import Task from '../models/tasks.model';
import type { ITask, ITaskForm, ITaskFilters } from '../types/tasks';
import type { IPaginatedResponse } from '@/types/paginate';

export const getTasks = async (params: ITaskFilters): Promise<IPaginatedResponse<ITask>> => {
  return await axios.get<IPaginatedResponse<ITask>>('/api/tasks', { params });
};

export const getTaskById = async (id: number): Promise<Task> => {
  const { data } = await axios.get<{ data: ITask }>(`/api/tasks/${id}`);
  return new Task(data);
};

export const createTask = async (form: Partial<ITaskForm>): Promise<void> => {
  return await axios.post('/api/tasks', form);
};

export const updateTaskById = async (id: number, form: Partial<ITaskForm>): Promise<void> => {
  return await axios.put(`/api/tasks/${id}`, form);
};

export const deleteTaskById = async (id: number): Promise<void> => {
  await axios.delete(`/api/tasks/${id}`);
};
