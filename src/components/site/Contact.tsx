import { Clock, Mail, MapPin, Navigation, PawPrint, Phone } from "lucide-react";

import { contacts } from "@/config/contacts";
import { useI18n } from "@/i18n";
import { fullAddress, primaryPhone, telHref, whatsappHref } from "@/lib/links";

import { BrandIcon } from "./BrandIcon";
import { Reveal } from "./shared";

const actionClass =
  "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl px-5 py-4 transition-all";
const glassAction = `${actionClass} bg-card/15 backdrop-blur-md hover:bg-card/25`;

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
      →
    </span>
  );
}

export function Contact() {
  const { t, lang } = useI18n();
  return (
    <section id="contact" className="relative section-space">
      <div className="site-container">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-cta p-5 sm:p-8 text-primary-foreground shadow-glow lg:p-14">
          {/* decorative blobs */}
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-card/10 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-card/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-card/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <PawPrint className="h-3.5 w-3.5" /> {t.contact.eyebrow}
              </span>
              <h2 className="mt-4 font-display contact-title font-extrabold leading-tight">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/85">{t.contact.text}</p>

              <address className="mt-8 space-y-3 font-medium not-italic">
                <div className="flex min-w-0 items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0" />
                  <span>{fullAddress(lang)}</span>
                </div>
                {contacts.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="flex items-center gap-3 hover:underline"
                  >
                    <Phone className="h-5 w-5 shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
                {contacts.email && (
                  <a
                    href={`mailto:${contacts.email}`}
                    className="flex min-w-0 items-center gap-3 hover:underline"
                  >
                    <Mail className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 break-all">{contacts.email}</span>
                  </a>
                )}
                {contacts.hours.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      {contacts.hours.map((hours) => (
                        <div key={hours.from}>
                          {t.days[hours.from]}
                          {hours.to !== hours.from && `–${t.days[hours.to]}`}: {hours.opens}–
                          {hours.closes}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </address>
            </div>

            <div className="grid gap-3 sm:grid-cols-1">
              <a href={telHref(primaryPhone)} className={glassAction}>
                <span className="flex min-w-0 items-center gap-3 font-semibold">
                  <Phone className="h-5 w-5 shrink-0" /> {t.contact.call}
                </span>
                <Arrow />
              </a>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionClass} bg-card text-contact-link shadow-soft hover:scale-[1.01]`}
                >
                  <span className="flex min-w-0 items-center gap-3 font-semibold">
                    <BrandIcon name="whatsapp" className="h-5 w-5 shrink-0" /> {t.contact.whatsapp}
                  </span>
                  <Arrow />
                </a>
              )}
              <a href="#map" className={glassAction}>
                <span className="flex min-w-0 items-center gap-3 font-semibold">
                  <Navigation className="h-5 w-5 shrink-0" /> {t.contact.directions}
                </span>
                <Arrow />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
