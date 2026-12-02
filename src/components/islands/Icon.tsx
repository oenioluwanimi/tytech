import { icons, type IconName } from '@/lib/icons';

interface Props {
  name: IconName;
  size?: number;
  className?: string;
}

/** React twin of components/ui/Icon.astro: same glyph source, same geometry. */
export default function Icon({ name, size = 20, className }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
