import type { ReactNode } from "react";

const prints = {
  cat: (
    <>
      <ellipse cx="13" cy="31" rx="6.5" ry="8" transform="rotate(-24 13 31)" />
      <ellipse cx="25" cy="18" rx="6.5" ry="8.5" transform="rotate(-6 25 18)" />
      <ellipse cx="40" cy="18" rx="6.5" ry="8.5" transform="rotate(6 40 18)" />
      <ellipse cx="51" cy="31" rx="6.5" ry="8" transform="rotate(24 51 31)" />
      <path d="M32 31c-8 0-15 8-15 15 0 6 4 9 8 8 3-1 4-2 7-2s4 1 7 2c4 1 8-2 8-8 0-7-7-15-15-15z" />
    </>
  ),
  dog: (
    <>
      <ellipse cx="12" cy="32" rx="6" ry="9.5" transform="rotate(-22 12 32)" />
      <ellipse cx="24" cy="20" rx="6" ry="10" transform="rotate(-5 24 20)" />
      <ellipse cx="40" cy="20" rx="6" ry="10" transform="rotate(5 40 20)" />
      <ellipse cx="52" cy="32" rx="6" ry="9.5" transform="rotate(22 52 32)" />
      <path d="M22 1l2.6 6h-4.4zM42 1l1.8 6h-4.4zM5 14l4.6 5-4.4 2zM59 14l-4.6 5 4.4 2z" />
      <path d="M32 35c-5 0-7 5-11 9-4 3-5 6-4 10 1 5 6 7 10 5 2-1 3-1 5-1s3 0 5 1c4 2 9 0 10-5 1-4 0-7-4-10-4-4-6-9-11-9z" />
    </>
  ),
  rabbit: (
    <>
      <ellipse cx="19" cy="20" rx="8" ry="16" transform="rotate(-6 19 20)" />
      <ellipse cx="45" cy="20" rx="8" ry="16" transform="rotate(6 45 20)" />
      <ellipse cx="27" cy="46" rx="5" ry="6.5" />
      <ellipse cx="38" cy="56" rx="5" ry="6.5" />
    </>
  ),
  bird: (
    <path
      d="M32 58V6M32 38C28 28 20 20 9 16M32 38c4-10 12-18 23-22"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
  ),
  hoof: (
    <>
      <path d="M29 6C17 9 9 24 11 41c1 10 7 16 13 14 5-2 6-8 6-16z" />
      <path d="M35 6c12 3 20 18 18 35-1 10-7 16-13 14-5-2-6-8-6-16z" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Animal = keyof typeof prints;

/** След животного. Цвет берётся из цвета текста. */
export function AnimalPrint({ animal, className }: { animal: Animal; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
      {prints[animal]}
    </svg>
  );
}

const order: Animal[] = ["cat", "dog", "rabbit", "bird", "hoof"];

/**
 * Следы в правом верхнем углу карточки: «проходят» при наведении.
 * single — один след для небольших карточек.
 * Карточке нужны классы group, relative и overflow-hidden, содержимому — relative.
 */
export function CardPrints({ index, single = false }: { index: number; single?: boolean }) {
  const animal = order[index % order.length];
  return (
    <span aria-hidden="true" className="card-prints text-primary">
      {!single && <AnimalPrint animal={animal} />}
      <AnimalPrint animal={animal} />
    </span>
  );
}
