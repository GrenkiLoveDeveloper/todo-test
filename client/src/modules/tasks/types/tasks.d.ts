import type { EnumTaskStatus } from '../enums/tasks.enums';
import type { IUser } from '@/modules/auth/types/auth';

/** Задача в формате TaskResource */
export interface ITask {
  id?: number;
  user_id?: number;
  title: string;
  description: string | null;
  due_date: Date | string | null;
  status: EnumTaskStatus;
  user?: Pick<IUser, 'id' | 'name'>;
  created_at?: Date | string;
  updated_at?: Date | string;
}

/** Payload формы создания/редактирования задачи */
export interface ITaskForm {
  title: string;
  description: string;
  due_date: string;
  status: EnumTaskStatus;
}

/** Параметры списка задач (GET /api/tasks) */
export interface ITaskFilters {
  page: number;
  perPage: number;
  sortBy: string;
  sortDirection: string;
  search?: string;
  status?: EnumTaskStatus;
}
