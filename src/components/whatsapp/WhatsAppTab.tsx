import { useState } from "react";
import { WHATSAPP_RESPONSE } from "../../data/whatsapp";

export function WhatsAppTab() {
  const [copied, setCopied] = useState(false);

  const copyWhatsApp = () => {
    navigator.clipboard.writeText(WHATSAPP_RESPONSE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div>
      <div className="font-sans text-sm text-accent mb-1.5 font-semibold">
        📱 WhatsApp Response to BaliSuperHost
      </div>
      <div className="font-sans text-xs text-muted leading-relaxed mb-4">
        Covers all 10 chef meals (no dinner on arrival night — only 4 guests) +
        Thor's separate airport transfer + massages + yoga. Copy, review, and
        send.
      </div>
      <button
        className="bg-accent text-bg border-none px-7 py-3 rounded-lg cursor-pointer font-sans font-semibold text-sm transition-colors hover:bg-accent-hover active:scale-[0.98]"
        onClick={copyWhatsApp}
      >
        {copied ? "✓ Copied!" : "Copy Full Message"}
      </button>
      <div className="mt-4">
        <pre className="bg-[#0D0D0D] border border-border rounded-lg p-5 font-sans text-xs leading-relaxed text-muted whitespace-pre-wrap break-words max-h-[520px] overflow-y-auto">
          {WHATSAPP_RESPONSE}
        </pre>
      </div>
      <div className="mt-4 px-4 py-3 bg-[#0D1117] rounded-lg font-sans text-xs text-accent leading-relaxed border-l-3 border-accent">
        💡 <strong>Before sending:</strong> (1) Get Thor's Apr 22 arrival time
        and update his transfer. (2) No chef dinner on Apr 21 — intentional,
        only 4 guests. (3) No chef dinner Apr 24 (Canggu birthday) or Apr 25
        (Savaya/Uluwatu). (4) Apr 26 breakfast at 5:30 AM is early — confirm BSH
        can do Villa Staff breakfast that early.
      </div>
    </div>
  );
}
