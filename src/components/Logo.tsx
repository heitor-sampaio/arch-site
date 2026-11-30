/** Logo oficial da ARCH. No escuro, invertida para branco (como no site atual). */
export function Logo({ className = '', invert = false }: { className?: string; invert?: boolean }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}arch-logo.png`}
      width={900}
      height={269}
      alt="ARCH Sistemas Inteligentes"
      className={`h-7 w-auto ${invert ? 'invert' : 'dark:invert'} ${className}`}
    />
  )
}
