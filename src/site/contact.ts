// A static site has no server: the call to action is a link. Numbers in international form, digits
// only (2010…), from .env.production or the host's build settings:
//   NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_PHONE_NUMBER
// Unset WhatsApp: the link opens WhatsApp's own contact picker with the message filled in (it works
// and never messages a stranger). Unset phone: hasPhone is false, so leave the call link out.

const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
const PHONE = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? '').replace(/\D/g, '');

export const hasWhatsapp = WHATSAPP.length > 0;
export const hasPhone = PHONE.length > 0;

/** wa.me link opening a chat with a first message written in the visitor's language. */
export function whatsappHref(text: string, number: string = WHATSAPP): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

export function telHref(number: string = PHONE): string {
  return `tel:+${number.replace(/\D/g, '')}`;
}
