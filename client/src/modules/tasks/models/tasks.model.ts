import { TaskDTO, TaskStatusOptions } from '../data/tasks.data';
import { DESCRIPTION_MAX_LENGTH } from '../data/constants';
import { useAuthStore } from '@/modules/auth/stores/authStore';

export default class Task extends TaskDTO {
  constructor(dto: TaskDTO) {
    super();
    Object.assign(this, dto);
  }

  get statusLabel(): string {
    const status = TaskStatusOptions.find(s => s.value === this.status);
    return status ? status.label : 'Неизвестно';
  }

  get statusColor(): string {
    const status = TaskStatusOptions.find(s => s.value === this.status);
    return status ? status.color : 'grey';
  }

  get dueDateFormatted(): string {
    return this.due_date ? new Date(this.due_date).toLocaleDateString('ru-RU') : '—';
  }

  get createdAtFormatted(): string {
    return this.created_at ? new Date(this.created_at).toLocaleDateString('ru-RU') : '—';
  }

  get ownerName(): string {
    return this.user?.name ?? '—';
  }

  get descriptionTruncated(): string {
    if (!this.description) return '';

    if (this.description.length <= DESCRIPTION_MAX_LENGTH) return this.description;

    return this.description.slice(0, DESCRIPTION_MAX_LENGTH) + '...';
  }

  get canModify(): boolean {
    const authStore = useAuthStore();
    return authStore.isAdmin || this.user_id === Number(authStore.state.userId);
  }
}
