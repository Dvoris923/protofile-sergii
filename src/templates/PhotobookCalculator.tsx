// components/PhotobookCalculator.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

type Option = {
  label: string;
  price: number;
  tooltip?: string;
};

const bookTypes: Option[] = [
  {
    label: "Економ",
    price: 200,
    tooltip:
      "Друкується на папері 200 г/м2. Комплектується твердою фотообкладинкою, сторінки розкриваються на 180°.",
  },
  {
    label: "Преміум",
    price: 250,
    tooltip:
      "Друкується на папері 200 г/м2. Між сторінками використовується додатковий картонний прошарок. Комплектується твердою фотообкладинкою, сторінки розкриваються на 180°.",
  },
];

const formats: Option[] = [
  { label: "20×30 см", price: 100 },
  { label: "23×23 см", price: 150 },
  { label: "30×30 см", price: 200 },
];

const covers: Option[] = [
  {
    label: "Глянцеве",
    price: 0,
    tooltip: "Базове покриття для фотообкладинок.",
  },
  {
    label: "Ексклюзивне",
    price: 40,
    tooltip:
      "Ексклюзивне покриття робить обкладинку ідеально гладкою, а на дотик нагадує оксамит. Володіє глибокою кольоропередачею.",
  },
];

const BASE_PRICE = 380;
const SPREAD_PRICE = 80;

type OptionGroupProps = {
  number: string;
  title: string;
  description?: string;
  name: string;
  options: Option[];
  selected: number;
  onChange: (index: number) => void;
  openTooltip: string | null;
  onToggleTooltip: (id: string) => void;
};

function OptionGroup({
  number,
  title,
  description,
  name,
  options,
  selected,
  onChange,
  openTooltip,
  onToggleTooltip,
}: OptionGroupProps) {
  return (
    <fieldset className="border-t border-[#dedbd5] pt-8 first:border-0 first:pt-0">
      <legend className="sr-only">{title}</legend>

      <div className="flex items-baseline gap-3">
        <span className="text-sm italic text-[#9b866c]">{number}</span>
        <h2 className="text-2xl font-light md:text-3xl">{title}</h2>
      </div>

      {description && (
        <p className="mt-2 text-sm text-[#6b6965]">{description}</p>
      )}

      <div
        className={`mt-5 grid gap-3 ${
          options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {options.map((option, index) => {
          const tooltipId = `${name}-${index}`;
          const isTooltipOpen = openTooltip === tooltipId;

          return (
            <div key={option.label} className="relative">
              <label
                className={`relative flex min-h-[74px] cursor-pointer items-center justify-between gap-3 rounded border px-5 py-4 transition-colors ${
                  selected === index
                    ? "border-[#313e4f] bg-[#e8edf0]"
                    : "border-[#d8d4ce] hover:border-[#8e969d]"
                }`}
              >
                <input
                  type="radio"
                  name={name}
                  value={option.label}
                  checked={selected === index}
                  onChange={() => onChange(index)}
                  className="sr-only"
                />

                <span className="text-sm">{option.label}</span>

                <div className="flex items-center gap-2 pr-6">
                  <span className="text-xs text-[#77736e]">
                    {option.price > 0 ? `+${option.price}` : "0"} грн
                  </span>

                  {option.tooltip && (
                    <button
                      type="button"
                      aria-label={`Інформація про ${option.label}`}
                      aria-expanded={isTooltipOpen}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onToggleTooltip(tooltipId);
                      }}
                      className={`grid size-5 shrink-0 place-items-center rounded-full border text-[11px] font-medium transition-colors ${
                        isTooltipOpen
                          ? "border-[#313e4f] bg-[#313e4f] text-white"
                          : "border-[#b5b0a8] text-[#6b6965] hover:border-[#313e4f] hover:text-[#313e4f]"
                      }`}
                    >
                      i
                    </button>
                  )}
                </div>

                <span
                  aria-hidden="true"
                  className={`absolute right-3 top-3 grid size-5 place-items-center rounded-full border text-xs ${
                    selected === index
                      ? "border-[#313e4f] bg-[#313e4f] text-white"
                      : "border-[#c8c4be]"
                  }`}
                >
                  {selected === index ? "✓" : ""}
                </span>
              </label>

              {option.tooltip && isTooltipOpen && (
                <div
                  role="dialog"
                  aria-label={`Інформація: ${option.label}`}
                  className="left-0 top-full z-20 mt-2 w-full rounded-md border border-white/10 bg-[#0b1320] p-4 text-[#f6f3ef] shadow-xl sm:absolute sm:w-80"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                    <span className="text-sm font-semibold text-[#f6f3ef]">
                      Інформація
                    </span>
                    <button
                      type="button"
                      aria-label="Закрити підказку"
                      onClick={() => onToggleTooltip(tooltipId)}
                      className="grid size-6 place-items-center rounded text-base leading-none text-[#94a3b8] transition-colors hover:bg-white/10 hover:text-white"
                    >
                      ×
                    </button>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#e2e8f0]">
                    {option.tooltip}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PhotobookCalculator() {
  const [bookType, setBookType] = useState(0);
  const [format, setFormat] = useState(0);
  const [cover, setCover] = useState(0);
  const [spreads, setSpreads] = useState(5);
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);

  const handleToggleTooltip = (id: string) => {
    setOpenTooltip((prev) => (prev === id ? null : id));
  };

  const total =
    BASE_PRICE +
    bookTypes[bookType].price +
    formats[format].price +
    covers[cover].price +
    spreads * SPREAD_PRICE;

  const rows = [
    { label: "Базова вартість", price: BASE_PRICE },
    {
      label: `Тип: ${bookTypes[bookType].label}`,
      price: bookTypes[bookType].price,
    },
    { label: `Формат: ${formats[format].label}`, price: formats[format].price },
    {
      label: `Обкладинка: ${covers[cover].label}`,
      price: covers[cover].price,
    },
    {
      label: `Розвороти: ${spreads} × ${SPREAD_PRICE} грн`,
      price: spreads * SPREAD_PRICE,
    },
  ];

  return (
    <section className="bg-[#f6f3ef] px-6 py-12 text-[#252525] md:px-10 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.43fr_1fr] lg:gap-14">
        <div className="space-y-10">
          <OptionGroup
            number="01"
            title="Тип фотокниги"
            description="Від типу залежить папір і палітурка."
            name="book-type"
            options={bookTypes}
            selected={bookType}
            onChange={setBookType}
            openTooltip={openTooltip}
            onToggleTooltip={handleToggleTooltip}
          />

          <OptionGroup
            number="02"
            title="Формат"
            description="Оберіть зручний розмір альбому."
            name="format"
            options={formats}
            selected={format}
            onChange={setFormat}
            openTooltip={openTooltip}
            onToggleTooltip={handleToggleTooltip}
          />

          <OptionGroup
            number="03"
            title="Обкладинка"
            name="cover"
            options={covers}
            selected={cover}
            onChange={setCover}
            openTooltip={openTooltip}
            onToggleTooltip={handleToggleTooltip}
          />

          <div className="border-t border-[#dedbd5] pt-8">
            <div className="flex items-baseline gap-3">
              <span className="text-sm italic text-[#9b866c]">04</span>
              <h2 className="text-2xl font-light md:text-3xl">
                Кількість розворотів
              </h2>
            </div>

            <p className="mt-2 text-sm text-[#6b6965]">
              Від 1 до 10 розворотів. Кожен розворот — 80 грн.
            </p>

            <div className="mt-5 flex items-center gap-6">
              <div className="inline-flex items-center rounded border border-[#d8d4ce]">
                <button
                  type="button"
                  aria-label="Зменшити кількість розворотів"
                  onClick={() => setSpreads((value) => Math.max(1, value - 1))}
                  disabled={spreads <= 1}
                  className="size-12 disabled:opacity-30"
                >
                  −
                </button>
                <span className="w-12 text-center text-xl">{spreads}</span>
                <button
                  type="button"
                  aria-label="Збільшити кількість розворотів"
                  onClick={() => setSpreads((value) => Math.min(10, value + 1))}
                  disabled={spreads >= 10}
                  className="size-12 disabled:opacity-30"
                >
                  +
                </button>
              </div>

              <div className="flex-1">
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={spreads}
                  onChange={(event) => setSpreads(Number(event.target.value))}
                  aria-label="Кількість розворотів"
                  className="w-full accent-[#313e4f]"
                />
                <div className="flex justify-between text-xs text-[#77736e]">
                  <span>1</span>
                  <span>10</span>
                </div>
              </div>
            </div>
          </div>

          <p className="border-t border-[#dedbd5] pt-6 text-xs leading-5 text-[#77736e]">
            Ціни можна оновити в налаштуваннях калькулятора.
          </p>
        </div>

        <aside className="h-fit rounded-lg bg-[#313e4f] p-8 text-[#f6f3ef]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#d0bea5]">
            Ваше замовлення
          </p>
          <h2 className="mt-3 text-3xl font-light">Орієнтовна вартість</h2>

          <dl className="mt-7 space-y-3 border-t border-white/20 pt-7 text-sm">
            {rows.map((row) => (
              <div key={row.label} className="flex justify-between gap-4">
                <dt className="text-white/70">{row.label}</dt>
                <dd className="shrink-0">{row.price} грн</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-end justify-between border-t border-white/20 pt-5">
            <span className="text-[11px] uppercase tracking-[0.2em]">
              Разом
            </span>
            <output aria-live="polite" className="text-4xl font-light">
              {total.toLocaleString("uk-UA")}{" "}
              <span className="text-xl">грн</span>
            </output>
          </div>

          <p className="mt-4 text-xs leading-5 text-white/60">
            Орієнтовна вартість. Остаточна сума залежить від зйомки та
            узгоджується індивідуально.
          </p>

          <Link
            href="#"
            className="mt-6 block rounded bg-[#b49b7d] px-5 py-4 text-center text-[11px] uppercase tracking-[0.16em] text-[#252525] hover:bg-[#c8b397]"
          >
            Замовити фотокнигу
          </Link>

          <Link
            href="#"
            className="mt-4 block text-center text-[11px] uppercase tracking-[0.16em] text-white/70 hover:text-white"
          >
            Подивитися альбоми
          </Link>
        </aside>
      </div>
    </section>
  );
}