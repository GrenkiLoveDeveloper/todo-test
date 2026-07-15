import { DEFAULT_DRAWER_MAX, DEFAULT_DRAWER_MIN, DEFAULT_DRAWER_KEY } from '@/data/constants';
import { debounce } from '@/utils/debounce';
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';

interface IResizableDrawerOptions {
  minWidth?: number;
  maxWidth?: number;
  storageKey?: string;
}

export const useResizableDrawer = (options?: IResizableDrawerOptions) => {
  const drawerWidth = ref(290);
  const isResizing = ref(false);

  const min = options?.minWidth ?? DEFAULT_DRAWER_MIN;
  const max = options?.maxWidth ?? DEFAULT_DRAWER_MAX;
  const key = options?.storageKey ?? DEFAULT_DRAWER_KEY;

  onMounted(() => {
    const saved = localStorage.getItem(key);
    if (saved) drawerWidth.value = Number(saved);
  });

  const onMouseMove = (event: MouseEvent) => {
    if (!isResizing.value) return;
    const newWidth = event.clientX;
    if (newWidth > min && newWidth < max) {
      drawerWidth.value = newWidth;
    }
  };

  const stopResize = () => {
    isResizing.value = false;
    document.body.style.cursor = 'default';
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', stopResize);
  };

  const startResize = () => {
    isResizing.value = true;
    document.body.style.cursor = 'col-resize';
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopResize);
  };

  const saveWidth = debounce((val: number) => {
    localStorage.setItem(key, String(val));
  }, 350);

  watch(drawerWidth, val => {
    saveWidth(val);
  });

  onBeforeUnmount(() => {
    document.body.style.cursor = 'default';
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', stopResize);
    localStorage.removeItem(key);
    saveWidth.cancel();
  });

  return {
    drawerWidth,
    startResize,
    isResizing,
  };
};
