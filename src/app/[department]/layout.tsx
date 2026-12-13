import type { Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Page } from '@/components/layout/Page';
import { departmentIds, isDepartmentId } from '@/content/departments';
import { themeViewport } from '@/lib/theme';

export const dynamicParams = false;

export const generateStaticParams = () => departmentIds.map((department) => ({ department }));

export async function generateViewport({ params }: LayoutProps<'/[department]'>): Promise<Viewport> {
  const { department } = await params;
  return themeViewport(isDepartmentId(department) ? department : 'main');
}

/** Inside a department the whole page, header to footer, takes its colour. */
export default async function DepartmentLayout({ params, children }: LayoutProps<'/[department]'>) {
  const { department } = await params;
  if (!isDepartmentId(department)) notFound();

  return <Page theme={department}>{children}</Page>;
}
