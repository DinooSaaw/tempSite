import tempWatchUrl from '../../tempwatch.png';
import { cn } from '../utils/cn';

interface WatchImageProps {
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function WatchImage({ alt, className, imageClassName, priority = false }: WatchImageProps) {
  return (
    <div className={cn('flex h-full w-full items-center justify-center', className)}>
      <img
        src={tempWatchUrl}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'h-full w-full object-contain drop-shadow-[0_28px_28px_rgba(0,0,0,0.58)]',
          imageClassName,
        )}
      />
    </div>
  );
}
