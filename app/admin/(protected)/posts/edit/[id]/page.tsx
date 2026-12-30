import { notFound } from 'next/navigation';
import { getAdminPostById } from '@/lib/blog';
import { PostEditor } from '../../PostEditor';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const post = await getAdminPostById(params.id).catch(() => null);
  if (!post) notFound();

  return (
    <PostEditor
      initial={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        featuredImage: post.featuredImage,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        status: post.status,
      }}
    />
  );
}
