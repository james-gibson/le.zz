import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** The one helper every shadcn-registry component expects. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
