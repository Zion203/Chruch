import { Shell } from "@/components/Shell";
import { AdminGate } from "@/components/AdminGate";
import { AdminEdit } from "@/components/AdminEdit";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell>
      <AdminGate>
        <AdminEdit id={id} />
      </AdminGate>
    </Shell>
  );
}
