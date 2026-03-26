const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
const whatsappMessage = encodeURIComponent(
  "Hola BaOgsystems, me gustaría solicitar una propuesta para mi proyecto."
);

const cleanDisplayPhone = rawPhone.replace(/ecuador/gi, "").trim();
const cleanDialPhone = cleanDisplayPhone.replace(/[^\d+]/g, "");
const phoneForHref = cleanDialPhone
  ? cleanDialPhone.startsWith("+")
    ? cleanDialPhone
    : `+${cleanDialPhone}`
  : "";
const whatsappPhone = phoneForHref.replace("+", "");

const href = whatsappPhone ? `https://wa.me/${whatsappPhone}?text=${whatsappMessage}` : "/contacto";

export function WhatsAppFab() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir conversación en WhatsApp"
      className="wa-fab"
    >
      <span aria-hidden className="wa-fab-halo" />
      <span aria-hidden className="wa-fab-sparks" />
      <span aria-hidden className="wa-fab-ring" />
      <span aria-hidden className="wa-fab-tooltip">
        ¿Necesitas ayuda o más información?
      </span>
      <span className="wa-fab-icon-wrap">
        <svg
          viewBox="0 0 32 32"
          role="img"
          aria-hidden="true"
          focusable="false"
          className="wa-fab-icon"
        >
          <path
            fill="currentColor"
            d="M19.11 17.25c-.28-.14-1.66-.82-1.92-.91-.26-.09-.45-.14-.63.14-.19.28-.73.91-.89 1.1-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.27-1.41-.84-.75-1.4-1.68-1.56-1.96-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.63-1.53-.86-2.1-.23-.55-.47-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.71 1.14 2.9c.14.19 1.96 2.99 4.75 4.19.66.28 1.17.45 1.57.57.66.21 1.26.18 1.73.11.53-.08 1.66-.68 1.89-1.34.23-.66.23-1.23.16-1.35-.07-.12-.26-.19-.54-.33z"
          />
          <path
            fill="currentColor"
            d="M16.03 5.33c-5.86 0-10.62 4.76-10.62 10.62 0 1.87.49 3.69 1.42 5.29L5.33 26.7l5.58-1.46a10.56 10.56 0 0 0 5.12 1.31c5.86 0 10.62-4.76 10.62-10.62S21.89 5.33 16.03 5.33zm0 19.48c-1.62 0-3.21-.44-4.59-1.28l-.33-.2-3.31.87.88-3.23-.22-.33a8.86 8.86 0 0 1-1.36-4.71c0-4.9 3.99-8.89 8.89-8.89s8.89 3.99 8.89 8.89-3.99 8.88-8.86 8.88z"
          />
        </svg>
      </span>
    </a>
  );
}
