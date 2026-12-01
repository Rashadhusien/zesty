// Client-side helpers: UTM capture, analytics wrapper, WhatsApp link decoration.

type Props = Record<string, string | number | boolean | undefined>;

const UTM_KEY = "zesty_utm";

export function captureUtm(): void {
  try {
    if (sessionStorage.getItem(UTM_KEY)) return;
    const p = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = p.get(k);
      if (v) utm[k] = v.slice(0, 60);
    }
    sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    /* storage blocked — ignore */
  }
}

export function utmSource(): string {
  try {
    const u = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}");
    return u.utm_source || "direct";
  } catch {
    return "direct";
  }
}

export function track(event: string, props: Props = {}): void {
  const w = window as any;
  const payload = { ...props, source: utmSource() };
  if (typeof w.plausible === "function") w.plausible(event, { props: payload });
  if (typeof w.gtag === "function") w.gtag("event", event, payload);
  if (import.meta.env.DEV) console.debug("[track]", event, payload);
}

/** Appends `ref: <source>` to every wa.me link that carries a text, and tracks clicks. */
export function wireWhatsAppLinks(): void {
  document.querySelectorAll<HTMLAnchorElement>("a[data-wa]").forEach((a) => {
    a.addEventListener("click", () => {
      const url = new URL(a.href);
      const text = url.searchParams.get("text");
      if (text && !text.includes("ref:")) {
        url.searchParams.set("text", `${text}\nref: ${utmSource()}`);
        a.href = url.toString();
      }
      track(a.dataset.wa || "whatsapp_click", { place: a.dataset.place });
    });
  });
}
