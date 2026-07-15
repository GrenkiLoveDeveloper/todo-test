import type { RouteLocationNormalized } from 'vue-router';
import { LayoutsData } from '@/data/layouts.data';

export const loadLayoutMiddleware = async (route: RouteLocationNormalized): Promise<void> => {
  const { layout } = route.meta;
  const layoutName = (layout as string) || 'default';
  const fileNameWithoutExtension = LayoutsData.find(l => l.name === layoutName)?.fileName;
  const component = await import(`@/layouts/${fileNameWithoutExtension}.vue`);
  route.meta.layoutComponent = component.default;
};
