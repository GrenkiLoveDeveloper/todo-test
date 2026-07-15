export interface IMenuItem {
  label: string;
  icon?: string;
  to?: string;
  children?: IMenuItem[];
}

export const menuItems: IMenuItem[] = [{ label: 'Задачи', icon: 'task_alt', to: '/' }];
