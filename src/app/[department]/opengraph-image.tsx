import { departmentIds, isDepartmentId } from '@/content/departments';
import { site } from '@/content/site';
import { shareImage, shareImageSize } from '@/lib/shareImage';

export const alt = site.name;
export const size = shareImageSize;
export const contentType = 'image/png';

export const generateStaticParams = () => departmentIds.map((department) => ({ department }));

export default async function OpenGraphImage({ params }: { params: Promise<{ department: string }> }) {
  const { department } = await params;
  return shareImage(isDepartmentId(department) ? department : 'main');
}
