import { PageHeader } from './PageHeader.tsx';

export function pageHeaderRendersTitle() {
  if (typeof PageHeader !== 'function') {
    throw new Error('PageHeader must be a function component');
  }
  const tree = PageHeader({ pageTitle: 'Add task' });
  if (!tree) {
    throw new Error('PageHeader must return an element');
  }
  return tree;
}
