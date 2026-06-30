import { Shell } from "@/components/Shell";
import { AdminGate } from "@/components/AdminGate";
import { AdminList } from "@/components/AdminList";

export default function AdminPage() {
  return (
    <Shell>
      <AdminGate>
        <AdminList />
      </AdminGate>
    </Shell>
  );
}
