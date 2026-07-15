<template>
  <q-card class="no-shadow q-ma-sm" bordered>
    <q-card-section>
      <div class="text-h6 text-grey-8">{{ tasksListLabels.title }}</div>
    </q-card-section>
    <q-separator />
    <q-card-section class="q-pa-none q-mb-md">
      <q-btn
        to="/tasks/create"
        icon="add"
        class="q-ma-sm"
        :label="tasksListLabels.addTask"
        ripple
        color="primary"
        no-caps
      />
      <q-card-section class="q-pa-sm q-mb-sm">
        <div class="row q-col-gutter-sm">
          <div class="col-12 col-md-4">
            <q-input
              :model-value="search"
              :label="tasksListFilterLabels.search"
              dense
              outlined
              clearable
              @update:model-value="onSearchInput"
            >
              <template #prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-3">
            <q-select
              :model-value="status"
              :options="TaskStatusOptions"
              :label="tasksListFilterLabels.status"
              emit-value
              map-options
              outlined
              dense
              clearable
              @update:model-value="onStatusFilterChange"
            />
          </div>
        </div>
      </q-card-section>
    </q-card-section>
    <q-card-section>
      <q-table
        v-model:pagination="pagination"
        :rows="tasks"
        :columns="columns"
        row-key="id"
        flat
        binary-state-sort
        :loading="loading"
        :rows-per-page-options="rowsPerPageOptions"
        @request="onRequest"
      >
        <template #body-cell-description="props">
          <q-td :props="props">
            <span v-if="props.row.description">
              {{ props.row.descriptionTruncated }}
              <q-tooltip max-width="400px">{{ props.row.description }}</q-tooltip>
            </span>
            <span v-else class="text-grey">—</span>
          </q-td>
        </template>
        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge :color="props.row.statusColor" class="q-pa-xs">
              {{ props.row.statusLabel }}
            </q-badge>
          </q-td>
        </template>
        <template #body-cell-actions="props">
          <q-td :props="props">
            <template v-if="props.row.canModify">
              <q-btn :to="`/tasks/${props.row.id}/edit`" icon="edit" color="primary" flat dense>
                <q-tooltip>{{ tasksListLabels.actions.edit }}</q-tooltip>
              </q-btn>
              <q-btn icon="delete" color="negative" flat dense @click="deleteTask(props.row.id)">
                <q-tooltip>{{ tasksListLabels.actions.delete }}</q-tooltip>
              </q-btn>
            </template>
          </q-td>
        </template>
        <template #no-data>
          <div class="full-width row flex-center text-grey-7 q-pa-lg">{{ tasksListLabels.noData }}</div>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { debounce } from '@/utils/debounce';
import { rowsPerPageOptions } from '@/data/constants';
import { useAuthStore } from '@/modules/auth/stores/authStore';
import { useTasksStore } from '@/modules/tasks/stores/tasks.store';
import {
  TaskStatusOptions,
  tasksListLabels,
  tasksListFilterLabels,
  getTasksListColumns,
} from '@/modules/tasks/data/tasks.data';
import type { EnumTaskStatus } from '@/modules/tasks/enums/tasks.enums';
import type { TableRequestProps } from '@/types/quasar';

const authStore = useAuthStore();
const tasksStore = useTasksStore();
const { tasks, total, pageNumber, perPage, sortBy, sortDirection, search, status, loading } = storeToRefs(tasksStore);
const { fetchTasks, deleteTask, setPageNumber, setPerPage, setSorting, setFiltersFromQuery } = tasksStore;

const columns = computed(() => getTasksListColumns(authStore.isAdmin));

const pagination = computed({
  get: () => ({
    sortBy: sortBy.value,
    descending: sortDirection.value === 'desc',
    page: pageNumber.value,
    rowsPerPage: perPage.value,
    rowsNumber: total.value,
  }),
  set: val => {
    setPageNumber(val.page);
    setPerPage(val.rowsPerPage);
    if (val.sortBy) {
      setSorting(val.sortBy, val.descending ? 'desc' : 'asc');
    }
  },
});

onMounted(async () => {
  setFiltersFromQuery();
  await fetchTasks();
});

const onRequest = async (props: TableRequestProps) => {
  const { page, rowsPerPage, sortBy: newSortBy, descending } = props.pagination;
  setPageNumber(page);
  setPerPage(rowsPerPage);
  if (newSortBy) {
    setSorting(newSortBy, descending ? 'desc' : 'asc');
  }
  await fetchTasks();
};

const onSearchInput = debounce((value: string | number | null) => {
  search.value = String(value ?? '');
  fetchTasks(true);
}, 500);

const onStatusFilterChange = (value: EnumTaskStatus | null) => {
  status.value = value ?? null;
  fetchTasks(true);
};
</script>

<style scoped></style>
