"use client";

import { createContext, useContext, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { CloseIcon } from "@/components/shared/icons";

export type ServiceKey = "marketing" | "chatbots" | "rebranding";
type Channel = "desktop" | "mobile";

const PHONE = "+56979760958";
const EMAIL = "fghuidobro95@gmail.com";
const SERVICES = ["Chatbot", "Rebranding web", "Marketing 360"] as const;
const TIMES = ["Menos de 15 días", "Pronto", "Solo estoy cotizando"] as const;

const preset: Record<ServiceKey, (typeof SERVICES)[number]> = {
  chatbots: "Chatbot",
  rebranding: "Rebranding web",
  marketing: "Marketing 360",
};

const ContactContext = createContext<((service?: ServiceKey) => void) | null>(null);

export function useContact() {
  return useContext(ContactContext);
}

function message(name: string, service: string, when: string) {
  return [
    "Hola.",
    "",
    "¿Cómo se llama tu negocio?",
    name,
    "",
    "¿Qué servicio necesitas?",
    service,
    "",
    "¿Para cuándo lo necesitas?",
    when,
    "",
    "Datos de contacto:",
    PHONE,
    EMAIL,
  ].join("\n");
}

function sendLinks(channel: Channel, text: string, name: string) {
  const encoded = encodeURIComponent(text);
  const subject = encodeURIComponent(`Consulta — ${name}`);
  const to = encodeURIComponent(EMAIL);
  if (channel === "mobile") {
    return {
      whatsapp: `https://wa.me/56979760958?text=${encoded}`,
      outlook: `ms-outlook://compose?to=${to}&subject=${subject}&body=${encoded}`,
      gmail: `googlegmail://co?to=${to}&subject=${subject}&body=${encoded}`,
    };
  }
  return {
    whatsapp: `https://wa.me/56979760958?text=${encoded}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${encoded}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${encoded}`,
  };
}

export function ContactProvider({ channel, children }: { channel: Channel; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("");
  const openContact = (next?: ServiceKey) => {
    setService(next ? preset[next] : "");
    setOpen(true);
  };

  return (
    <ContactContext.Provider value={openContact}>
      {children}
      {open ? (
        <ContactDialog
          channel={channel}
          service={service}
          onService={setService}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </ContactContext.Provider>
  );
}

function ContactDialog({
  channel,
  service,
  onService,
  onClose,
}: {
  channel: Channel;
  service: string;
  onService: (value: string) => void;
  onClose: () => void;
}) {
  const base = useId();
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [ready, setReady] = useState<string | null>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !service || !when) return;
    setReady(message(name.trim(), service, when));
  };

  const links = ready ? sendLinks(channel, ready, name.trim()) : null;
  const external = channel === "desktop" ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

  return (
    <div className="contact-layer" onClick={onClose}>
      <div
        className={`contact-dialog contact-dialog-${channel}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${base}-title`}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="contact-close" aria-label="Cerrar" onClick={onClose}>
          <CloseIcon />
        </button>
        <h2 id={`${base}-title`}>{links ? "Elige un método de contacto" : "Contacto"}</h2>
        {links && ready ? (
          <div className="contact-send">
            <p className="contact-lead">Tu consulta está lista. Elige dónde prefieres continuar.</p>
            <dl className="contact-summary">
              <div>
                <dt>Negocio</dt>
                <dd>{name.trim()}</dd>
              </div>
              <div>
                <dt>Servicio</dt>
                <dd>{service}</dd>
              </div>
              <div>
                <dt>Plazo</dt>
                <dd>{when}</dd>
              </div>
            </dl>
            <div className="contact-apps">
              <a className="contact-choice" href={links.whatsapp} {...external}>
                <img src="/assets/contact-icons/whatsapp.png" alt="" />
                WhatsApp
              </a>
              <a className="contact-choice" href={links.outlook} {...external}>
                <img src="/assets/contact-icons/outlook.png" alt="" />
                Outlook
              </a>
              <a className="contact-choice" href={links.gmail} {...external}>
                <img src="/assets/contact-icons/gmail.png" alt="" />
                Gmail
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label htmlFor={`${base}-name`}>¿Cómo se llama tu negocio?</label>
            <input
              id={`${base}-name`}
              name="negocio"
              type="text"
              autoFocus
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <fieldset>
              <legend>¿Qué servicio necesitas?</legend>
              {SERVICES.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="servicio"
                    required
                    checked={service === option}
                    onChange={() => onService(option)}
                  />
                  {option}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>¿Para cuándo lo necesitas?</legend>
              {TIMES.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="cuando"
                    required
                    checked={when === option}
                    onChange={() => setWhen(option)}
                  />
                  {option}
                </label>
              ))}
            </fieldset>
            <button type="submit">Continuar</button>
          </form>
        )}
      </div>
    </div>
  );
}
