export interface ILayoutDTO {
  name: string;
  fileName: string;
}

export const LayoutsData: ILayoutDTO[] = [
  { name: 'default', fileName: 'DefaultLayout' },
  { name: 'admin', fileName: 'AdminLayout' },
];
