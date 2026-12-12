import { notFound } from "next/navigation";
import { BlogFeed } from "../../BlogFeed";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^(?:\d{1,4}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.test(id)) notFound();
  return <BlogFeed postId={id} />;
}
