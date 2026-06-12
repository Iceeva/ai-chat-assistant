import { User } from 'lucide-react';

export function UserAvatar({ size = 28 }) {
  return (
    <div
      className="rounded-full bg-gpt-border flex items-center justify-center text-gpt-text"
      style={{ width: size, height: size }}
    >
      <User size={size * 0.5} />
    </div>
  );
}

export function AIAvatar({ size = 28 }) {
  return (
    <div
      className="rounded-full bg-gpt-green flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="white">
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729z"/>
      </svg>
    </div>
  );
}
