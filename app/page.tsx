import { getSlots } from "@/lib/store";
import { getT } from "@/lib/i18n";
import SignupForm from "./SignupForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [slots, { t }] = await Promise.all([getSlots(), getT()]);
  return (
    <div className="card">
      <h2>{t.signupTitle}</h2>
      <SignupForm slots={slots} t={t} />
    </div>
  );
}
