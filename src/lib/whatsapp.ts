export function waLink(number: string, text?: string): string {
  const n = number.replace(/\D/g, "");
  return text ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/${n}`;
}

export const MSG = {
  remindMe: "أهلاً Zesty، فكروني أول ما تفتحوا 🤍",
  hello: "أهلاً Zesty 👋 عندي سؤال:",
};
