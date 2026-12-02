import { WHATSAPP_NUMBER } from "./data";

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
