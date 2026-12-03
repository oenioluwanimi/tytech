/**
 * Enquiry links. TY Tech quotes prices on request, so every "Enquire now" and
 * "Request a quote" action builds a pre-filled message. It goes to WhatsApp
 * when a number is configured, otherwise to email.
 */
import { site } from '@/config/site';

export interface EnquiryLine {
  name: string;
  qty: number;
  color?: string;
}

const describe = ({ name, qty, color }: EnquiryLine) =>
  `• ${qty} × ${name}${color ? ` (${color})` : ''}`;

export function enquiryMessage(lines: EnquiryLine[]): string {
  return [
    `Hello ${site.name}, I'd like a quote for:`,
    '',
    ...lines.map(describe),
    '',
    'Please let me know availability and delivery details. Thank you.',
  ].join('\n');
}

export function enquiryHref(lines: EnquiryLine[]): string {
  const text = enquiryMessage(lines);
  if (site.contact.whatsapp) {
    return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  }
  const subject = lines.length === 1 ? `Enquiry: ${lines[0]!.name}` : `Quote request (${lines.length} items)`;
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

export const whatsappHref = `https://wa.me/${site.contact.whatsapp}`;
export const telHref = `tel:${site.contact.phone.replace(/[^\d+]/g, '')}`;
export const mailHref = `mailto:${site.contact.email}`;

export const enquiryChannel = site.contact.whatsapp ? 'WhatsApp' : 'email';
