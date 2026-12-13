// src/templates/ContactsSection.tsx
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

type IconProps = {
  className?: string;
};

function InstagramIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

type SocialItem = {
  name: string;
  handle: string;
  href: string;
  icon: ComponentType<IconProps>;
};

const socials: SocialItem[] = [
  {
    name: "INSTAGRAM",
    handle: "@serhiikarni...",
    href: "https://www.instagram.com/serhiikarnieienko_ph",
    icon: InstagramIcon,
  },
  {
    name: "TELEGRAM",
    handle: "Написати",
    href: "https://t.me/+380931924417",
    icon: Send,
  },
  {
    name: "FACEBOOK",
    handle: "Сторінка",
    href: "https://www.facebook.com/",
    icon: FacebookIcon,
  },
];

export function ContactsSection() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="bg-[#F5F2EC] py-14 text-[#313e4f] sm:py-20 lg:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[40px]">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Ліва колонка */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7A746B]">
              ФОТОГРАФ · ВІДЕОГРАФ
            </p>

            <h2
              id="contacts-heading"
              className="font-cormorant mt-4 text-5xl font-normal not-italic leading-[1.04] tracking-tight text-[#232A34] sm:text-6xl xl:text-[68px]"
            >
              Сергій
              <br />
              Карнієнко
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#6E6A63] sm:text-[15px]">
              Працюю в Нововолинську та Волинській області. Знімаю портрети,
              сімейні історії, свята, події та відео.
            </p>
          </div>

          {/* Права колонка */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#313e4f]/15 pt-7">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7A746B]">
                ТЕЛЕФОН
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="tel:+380931924417"
                  className="font-cormorant text-3xl font-normal not-italic tracking-tight text-[#232A34] transition-colors hover:text-[#9E886B] sm:text-4xl xl:text-[42px]"
                >
                  +380 93 19 24 417
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href="https://t.me/+380931924417"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Написати у Telegram"
                    title="Telegram"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#313e4f]/20 bg-[#F9F7F3] text-[#313e4f] transition-all duration-300 hover:border-[#232A34] hover:bg-[#232A34] hover:text-[#F5F2EC]"
                  >
                    <Send className="size-3.5" />
                  </a>

                  <a
                    href="viber://chat?number=%2B380931924417"
                    aria-label="Написати у чат або Viber"
                    title="Чат / Viber"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#313e4f]/20 bg-[#F9F7F3] text-[#313e4f] transition-all duration-300 hover:border-[#232A34] hover:bg-[#232A34] hover:text-[#F5F2EC]"
                  >
                    <MessageCircle className="size-3.5" />
                  </a>

                  <a
                    href="tel:+380931924417"
                    aria-label="Зателефонувати"
                    title="Зателефонувати"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#313e4f]/20 bg-[#F9F7F3] text-[#313e4f] transition-all duration-300 hover:border-[#232A34] hover:bg-[#232A34] hover:text-[#F5F2EC]"
                  >
                    <Phone className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7A746B]">
                  EMAIL
                </p>
                <a
                  href="mailto:serheykarneyenko@gmail.com"
                  className="mt-2.5 inline-flex items-center gap-2 text-sm font-normal text-[#313e4f] transition-colors hover:text-[#9E886B] sm:text-[15px]"
                >
                  <Mail className="size-4 shrink-0 text-[#7A746B]" />
                  <span>serheykarneyenko@gmail.com</span>
                </a>
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7A746B]">
                  ЛОКАЦІЯ
                </p>
                <p className="mt-2.5 inline-flex items-center gap-2 text-sm font-normal text-[#313e4f] sm:text-[15px]">
                  <MapPin className="size-4 shrink-0 text-[#7A746B]" />
                  <span>Нововолинськ, Україна</span>
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[#313e4f]/15 pt-6">
              <div className="grid gap-3.5 sm:grid-cols-3">
                {socials.map(({ name, handle, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#313e4f]/15 bg-[#F9F7F3] px-4 py-3.5 transition-all duration-300 hover:border-[#232A34] hover:bg-[#232A34] hover:text-[#F5F2EC]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#313e4f]/8 text-[#313e4f] transition-colors duration-300 group-hover:bg-white/15 group-hover:text-[#F5F2EC]">
                        <Icon className="size-4" />
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-[#232A34] transition-colors group-hover:text-[#F5F2EC]">
                          {name}
                        </p>
                        <p className="truncate text-xs text-[#7A746B] transition-colors group-hover:text-[#F5F2EC]/75">
                          {handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="size-4 shrink-0 text-[#7A746B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2EC]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}