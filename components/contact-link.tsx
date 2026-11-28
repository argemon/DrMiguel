import { external, profile } from "../lib/profile";
export function ChatIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.7 11.6a8.8 8.8 0 0 1-13 7.7L3 20.6l1.3-4.5a8.8 8.8 0 1 1 16.4-4.5Z" />
      <path d="M8.5 7.5c-.7.1-1.1 1.2-.9 2.1.5 2.8 3.5 5.8 6.6 6.1 1 .1 2-.8 2-1.7l-2.6-1.2-.9 1c-1.5-.5-2.6-1.6-3.2-3l.8-1-1-2.3Z" />
    </svg>
  );
}
export function ContactLink({
  children,
  kind = "",
}: {
  children: React.ReactNode;
  kind?: string;
}) {
  return (
    <a className={"contact-link " + kind} href={profile.whatsapp} {...external}>
      <ChatIcon />
      {children}
    </a>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow flex items-center gap-3">
      <span aria-hidden="true" />
      {children}
    </div>
  );
}
