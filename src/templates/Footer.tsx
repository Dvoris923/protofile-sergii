// components/Footer.tsx
import Link from "next/link";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Image from "next/image";

const manrope = Manrope({ subsets: ["latin", "cyrillic"] });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "400",
});

// Replace "#" with your actual routes.
const navigation = [
  { label: "Головна", href: "#" },
  { label: "Портфоліо", href: "#" },
  { label: "Альбоми", href: "#" },
  { label: "Калькулятор", href: "#" },
  { label: "Сертифікат", href: "#" },
  { label: "Відгуки", href: "#" },
  { label: "Контакти", href: "#" },
];

export function Footer() {
  return (
    <footer className={`${manrope.className} bg-[#eeeae5] text-[#161616]`}>
      <div className="grid gap-10 px-6 py-12 md:grid-cols-[1.3fr_0.75fr_1fr] md:px-10 md:py-20">
        <div>
          {/* Replace with the exported logo asset. */}
           
          <div
            aria-label="CK"
            className="grid size-16 place-items-center rounded bg-[#313e4f] text-white"
          >
            <Link href="/" aria-label="На головну">
          <Image
            src="/logo2.png"
            alt="Karnieienko Serhii"
            width={40}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </Link>
          </div>

          <p className={`${cormorant.className} mb-3 mt-5 text-2xl leading-8`}>
            KARNIEIENKO SERHII
          </p>

          <p className="max-w-96 text-sm leading-[1.625] text-[#525252]">
            Фотограф і відеограф із Нововолинська. Портрети, сімейні
            історії, свята та події — знято з увагою до емоцій і атмосфери.
          </p>
        </div>

        <nav aria-label="Навігація">
          <h2 className="mb-5 text-[11px] font-normal uppercase tracking-[0.18em] text-[#77664f]">
            Навігація
          </h2>
          <ul className="grid list-none gap-3 text-sm leading-5">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-5 text-[11px] font-normal uppercase tracking-[0.18em] text-[#77664f]">
            Контакти
          </h2>
          <ul className="grid list-none gap-3 text-sm leading-5">
            <li>Нововолинськ, Україна</li>
            <li>
              <a href="tel:+380931924417" className="hover:underline">
                +380 93 19 24 417
              </a>
            </li>
            <li>
              <a
                href="mailto:serheykarneyenko@gmail.com"
                className="break-all hover:underline"
              >
                serheykarneyenko@gmail.com
              </a>
            </li>
            <li>@serhiikarnieienko_ph</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-[#dedbd5] px-6 py-6 text-xs text-[#696969] md:flex-row md:px-10">
        <span>© 2026 Сергій Карнієнко. Усі права захищено.</span>
        <span>Усі фотографії належать автору.</span>
      </div>
    </footer>
  );
}
