import { Button } from "./ui";
import { cta } from "@/lib/site";

/** Mobile-only action bar, always within thumb reach. WhatsApp lives in the floating button. */
export function StickyCta() {
  return (
    <aside aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-gold/30 bg-forest px-3 py-3 md:hidden">
      <Button href="/admission" variant="lime" className="flex-1 !px-3 !text-[0.9rem]">
        {cta.admission}
      </Button>
      <Button href="/contact-us#enquiry" variant="outlineLight" className="!px-5 !text-[0.9rem]">
        Contact
      </Button>
    </aside>
  );
}
