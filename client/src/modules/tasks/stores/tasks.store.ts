import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { getTasks, getTaskById, deleteTaskById } from '@/modules/tasks/api/tasks.api';
import Task from '@/modules/tasks/models/tasks.model';
import type { ITaskFilters } from '@/modules/tasks/types/tasks';
import { EnumTaskStatus } from '@/modules/tasks/enums/tasks.enums';
import notify from '@/plugins/notify';
import router from '@/router';

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([]);
  const pageNumber = ref(1);
  const perPage = ref(10);
  const sortBy = ref('created_at');
  const sortDirection = ref('desc');
  const total = ref(0);
  const search = ref('');
  const status = ref<EnumTaskStatus | null>(null);
  const loading = ref(false);

  const getParams = (): ITaskFilters => ({
    page: pageNumber.value,
    perPage: perPage.value,
    sortBy: sortBy.value,
    sortDirection: sortDirection.value,
    search: search.value || undefined,
    status: status.value ?? undefined,
  });

  const setSorting = (field: string, direction: string) => {
    sortBy.value = field;
    sortDirection.value = direction;
  };

  const setPageNumber = (newPageNumber: number) => {
    pageNumber.value = newPageNumber;
  };

  const setPerPage = (newPerPage: number) => {
    perPage.value = newPerPage;
  };

  const setTotal = (totalList: number) => {
    total.value = totalList;
  };

  const fetchTasks = async (reset: boolean = false) => {
    if (reset) {
      pageNumber.value = 1;
    }

    loading.value = true;
    try {
      const result = await getTasks(getParams());
      tasks.value = result.data.map(dto => new Task(dto));

      if (result.meta) {
        setPageNumber(result.meta.current_page);
        setPerPage(result.meta.per_page);
        setTotal(result.meta.total);
      }
    } finally {
      loading.value = false;
    }
  };

  const deleteTask = async (id: number): Promise<void> => {
    try {
      await deleteTaskById(id);
      await fetchTasks();
      notify.success('Задача удалена');
    } catch {
      notify.error('Ошибка при удалении задачи');
    }
  };

  const getTask = async (id: number): Promise<Task> => {
    let task = tasks.value.find(task => task.id === id);

    if (!task) {
      task = await getTaskById(id);
    }
    return task;
  };

  /** Восстановление фильтров из query-параметров URL */
  const setFiltersFromQuery = () => {
    const query = router.currentRoute.value.query;

    search.value = String(query.search ?? '');
    status.value = Object.values(EnumTaskStatus).find(value => value === query.status) ?? null;
    sortBy.value = String(query.sortBy ?? 'created_at');
    sortDirection.value = query.sortDirection === 'asc' ? 'asc' : 'desc';
    pageNumber.value = Number(query.page) || 1;
    perPage.value = Number(query.perPage) || 10;
  };

  /** Сборка query-параметров URL из текущих фильтров (дефолты в URL не пишем) */
  const getQuery = () => {
    const query: Record<string, string> = {};

    if (search.value) query.search = search.value;
    if (status.value) query.status = status.value;
    if (sortBy.value !== 'created_at') {
      query.sortBy = sortBy.value;
      query.sortDirection = sortDirection.value;
    }
    if (pageNumber.value > 1) query.page = String(pageNumber.value);
    if (perPage.value !== 10) query.perPage = String(perPage.value);

    return query;
  };

  watch([search, status, sortBy, sortDirection, pageNumber, perPage], () => router.replace({ query: getQuery() }));

  return {
    tasks,
    pageNumber,
    perPage,
    sortBy,
    sortDirection,
    total,
    search,
    status,
    loading,
    setSorting,
    setPageNumber,
    setPerPage,
    setFiltersFromQuery,
    fetchTasks,
    deleteTask,
    getTask,
  };
});
