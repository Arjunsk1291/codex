import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes } from 'react';

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn('inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium bg-primary text-white hover:opacity-90 disabled:opacity-50', className)} {...props} />;
}
