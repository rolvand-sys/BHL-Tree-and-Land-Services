interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const border =
    variant === 'light'
      ? 'bg-white border-[#1E7A20]/60'
      : 'bg-white border-[#A67B5B]/70';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${border} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src="./assets/bhl/favicon.png"
        alt="BHL"
        className="w-full h-full object-contain p-0.5"
      />
    </span>
  );
}
