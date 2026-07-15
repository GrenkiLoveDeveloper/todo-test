import { EnumTaskStatus } from '../enums/tasks.enums';
import type { ITask } from '../types/tasks';
import type { IUser } from '@/modules/auth/types/auth';
import type { QTableProps } from 'quasar';

/** DTO задачи в формате TaskResource */
export class TaskDTO implements ITask {
  id?: number;
  user_id?: number;
  title: string = '';
  description: string | null = null;
  due_date: Date | string | null = null;
  status: EnumTaskStatus = EnumTaskStatus.PENDING;
  user?: Pick<IUser, 'id' | 'name'>;
  created_at?: Date | string;
  updated_at?: Date | string;
}

export const TaskStatusOptions = [
  { label: 'Ожидает', value: EnumTaskStatus.PENDING, color: 'orange' },
  { label: 'В работе', value: EnumTaskStatus.IN_PROGRESS, color: 'blue' },
  { label: 'Завершена', value: EnumTaskStatus.COMPLETED, color: 'green' },
];

export const tasksListLabels = {
  title: 'Список задач',
  addTask: 'Добавить задачу',
  noData: 'Задач нет',
  columns: {
    title: 'Заголовок',
    owner: 'Владелец',
    description: 'Описание',
    status: 'Статус',
    dueDate: 'Дедлайн',
    createdAt: 'Дата создания',
    actions: 'Действия',
  },
  actions: {
    edit: 'Редактировать',
    delete: 'Удалить',
  },
};

export const getTasksListColumns = (isAdmin: boolean): QTableProps['columns'] => [
  { name: 'title', label: tasksListLabels.columns.title, field: 'title', sortable: false, align: 'left' },
  ...(isAdmin
    ? [
        {
          name: 'owner',
          label: tasksListLabels.columns.owner,
          field: 'ownerName',
          sortable: false,
          align: 'left' as const,
        },
      ]
    : []),
  {
    name: 'description',
    label: tasksListLabels.columns.description,
    field: 'descriptionTruncated',
    sortable: false,
    align: 'left',
  },
  { name: 'status', label: tasksListLabels.columns.status, field: 'statusLabel', sortable: true, align: 'left' },
  { name: 'due_date', label: tasksListLabels.columns.dueDate, field: 'dueDateFormatted', sortable: true, align: 'left' },
  {
    name: 'created_at',
    label: tasksListLabels.columns.createdAt,
    field: 'createdAtFormatted',
    sortable: true,
    align: 'left',
  },
  { name: 'actions', label: tasksListLabels.columns.actions, field: 'actions', sortable: false, align: 'left' },
];

export const tasksListFilterLabels = {
  search: 'Поиск',
  status: 'Статус',
};

export const tasksFormLabels = {
  createTitle: 'Новая задача',
  editTitle: 'Редактирование задачи',
  fields: {
    title: { label: 'Заголовок *', placeholder: 'Введите заголовок' },
    description: { label: 'Описание', placeholder: 'Введите описание задачи' },
    dueDate: { label: 'Дедлайн' },
    status: { label: 'Статус *' },
  },
  buttons: {
    create: 'Создать',
    save: 'Сохранить',
    cancel: 'Отмена',
  },
};
