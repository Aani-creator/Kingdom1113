import { getT } from "@/lib/i18n";
import AdminPanel from "./AdminPanel";

export default async function Admin() {
  const { t } = await getT();
  return <AdminPanel t={t} />;
}
