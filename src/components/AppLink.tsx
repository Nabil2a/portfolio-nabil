import type { MouseEvent, ReactNode } from "react";
import type { Navigate, RoutePath } from "../routing";

type AppLinkProps = {
  children: ReactNode;
  className?: string;
  href: RoutePath;
  navigate: Navigate;
};

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export function AppLink({ children, className, href, navigate }: AppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || isModifiedClick(event)) {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  return (
    <a className={className} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
