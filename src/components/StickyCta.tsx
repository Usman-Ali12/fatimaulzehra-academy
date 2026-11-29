import { Button, WhatsAppButton } from "./ui";
import { cta, whatsappLink } from "@/lib/site";

/** Mobile-only action bar, always within thumb reach. */
export function StickyCta() {
  const wa = !!whatsappLink();
  return (
    <aside aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-gold/30 bg-forest px-3 py-3 md:hidden">
      <Button href="/contact-us#enquiry" variant="lime" className="flex-1 !px-3 !text-[0.85rem]">
        {cta.trial}
      </Button>
      {wa && (
        <WhatsAppButton variant="outlineLight" className="!px-4 !text-[0.85rem]">
          WhatsApp
        </WhatsAppButton>
      )}
    </aside>
  );
}
