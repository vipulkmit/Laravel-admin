import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function timeAgo(dateString:any) {
  const now:any = new Date();
  const date:any = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);
  
  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) return interval === 1 ? '1 year ago' : `${interval} years ago`;

  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) return interval === 1 ? '1 month ago' : `${interval} months ago`;

  interval = Math.floor(seconds / 86400);
  if (interval >= 1) return interval === 1 ? '1 day ago' : `${interval} days ago`;

  interval = Math.floor(seconds / 3600);
  if (interval >= 1) return interval === 1 ? '1 hour ago' : `${interval} hours ago`;

  interval = Math.floor(seconds / 60);
  if (interval >= 1) return interval === 1 ? '1 minute ago' : `${interval} minutes ago`;

  return 'just now';
}

const dateStr = "2024-07-24T07:16:21.026Z";
console.log(timeAgo(dateStr));

export const handleOnlyNumbersEnter = (e: KeyboardEvent) => {
  const key = e.key;

  const inputField = e.target as HTMLInputElement;
  const currentValue = inputField.value;

  // Allow digits (0-9)
  if (/^\d$/.test(key)) {
    return; // Allow the keypress
  }

  if (key === '.' && !currentValue.includes('.')) {
    return; // Allow the keypress
  }

  const allowedKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
  ];

  if (allowedKeys.includes(key)) {
    return; // Allow the keypress
  }

  // Prevent all other keys
  e.preventDefault();
};
