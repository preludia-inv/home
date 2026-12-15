import { demos } from "../demos";
import { InvitationDemo } from "./InvitationDemo";
export function StandaloneInvitation({ demoId }: { demoId: string }) {
  const demo = demos.find(({ id }) => id === demoId);

  if (!demo) throw new Error("Unknown demo");

  return (
    <main className="standalone-invitation" aria-label={demo.title}>
      <InvitationDemo demo={demo} standalone />
    </main>
  );
}
