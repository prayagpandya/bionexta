import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

const logoAsset = new URL('../assets/bionexta-logo.png', import.meta.url).href;

export function Logo({
  tone = 'dark',
  className



}: {tone?: 'dark' | 'light';className?: string;}) {
  return (
    <Link
      to="/"
      className={twMerge(
        'group inline-flex items-center gap-3 transition-opacity duration-200 ease-premium hover:opacity-85',
        className
      )}
      aria-label="Bionexta Life Sciences LLP — Home">
      <span className={twMerge('shrink-0', tone === 'light' && 'bg-white/95 p-1')}>
        <img
          src={logoAsset}
          alt="Bionexta Life Sciences LLP Logo"
          className={twMerge(
            'h-9 w-auto max-w-[130px] object-contain sm:h-11',
            tone === 'light' ? 'lg:h-14' : 'lg:h-[50px]'
          )}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={twMerge(
            'font-display text-[15px] font-extrabold tracking-tight sm:text-[17px]',
            tone === 'dark' ? 'text-forest-900' : 'text-ivory'
          )}>
          
          BIONEXTA
        </span>
        <span
          className={twMerge(
            'mt-1 font-display text-[9px] font-semibold uppercase tracking-overline',
            tone === 'dark' ? 'text-warmgrey' : 'text-sage'
          )}>
          
          Life Sciences LLP
        </span>
      </span>
    </Link>);

}