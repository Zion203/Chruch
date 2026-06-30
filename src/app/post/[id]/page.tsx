import { Shell } from "@/components/Shell";
import { PostDetail } from "@/components/PostDetail";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell>
      <PostDetail id={id} />
    </Shell>
  );
}
