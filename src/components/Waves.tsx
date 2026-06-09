type Props = { className?: string; fill?: string; flip?: boolean };

// Cream wave on espresso background
export function WaveTop({ className = "", fill = "#FAF3E0" }: Props) {
  return (
    <svg
      className={`w-full block ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,40 L1440,0 L0,0 Z"
      />
    </svg>
  );
}

export function WaveBottom({ className = "", fill = "#FAF3E0" }: Props) {
  return (
    <svg
      className={`w-full block ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,40 C240,-10 480,80 720,50 C960,20 1200,-10 1440,40 L1440,80 L0,80 Z"
      />
    </svg>
  );
}

// Decorative leaf
export function Leaf({ className = "" }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 4C12 4 4 12 4 20C4 20 12 20 20 12C20 8 20 4 20 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 20L12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CoffeeBean({ className = "" }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="6" ry="9" transform="rotate(30 12 12)" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 7C10 10 10 14 9 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" transform="rotate(30 12 12)" />
    </svg>
  );
}

export function Steam({ className = "" }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 30" fill="none" aria-hidden="true">
      <path d="M8 26C8 22 12 22 12 18C12 14 8 14 8 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 28C14 24 18 24 18 20C18 16 14 16 14 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: Props) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M19.11 17.2c-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.54.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.64 1.12 2.82.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.58.65.21 1.24.18 1.71.11.52-.08 1.61-.66 1.84-1.3.23-.64.23-1.18.16-1.3-.07-.11-.25-.18-.52-.32z" />
      <path d="M16 3C8.82 3 3 8.82 3 16c0 2.54.73 4.92 1.99 6.95L3 29l6.2-1.64C11.18 28.48 13.54 29 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8c-2.05 0-3.97-.55-5.65-1.51l-.4-.24-3.68.97.99-3.58-.26-.41C5.86 19.87 5.2 18 5.2 16 5.2 10.04 10.04 5.2 16 5.2S26.8 10.04 26.8 16 21.96 26.8 16 26.8z" />
    </svg>
  );
}
