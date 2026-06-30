import { Shell } from "@/components/Shell";
import { AdminGate } from "@/components/AdminGate";
import { PostForm } from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <Shell>
      <AdminGate>
        <PostForm />
      </AdminGate>
    </Shell>
  );
}
