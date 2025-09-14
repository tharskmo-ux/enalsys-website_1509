
import { cn } from '@/lib/utils';

export const SectionSeparator = ({ className }: { className?: string }) => {
  return (
    <div className={cn('w-full flex justify-center relative z-10', className)}>
      <hr className="w-1/2 border-border/50" />
    </div>
  );
};
