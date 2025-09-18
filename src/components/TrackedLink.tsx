"use client";
import Link, { LinkProps } from 'next/link';
import { ReactNode, MouseEvent, forwardRef } from 'react';
import { trackHeroCta, trackProjectView } from '@/lib/analytics';

interface TrackedLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
  track?: { type: 'hero' | 'project'; value: string };
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export const TrackedLink = forwardRef<HTMLAnchorElement, TrackedLinkProps>(
  ({ track, onClick, children, className, ...linkProps }, ref) => {
    function handleClick(e: MouseEvent<HTMLAnchorElement>) {
      if (track) {
        if (track.type === 'hero') trackHeroCta(track.value);
        if (track.type === 'project') trackProjectView(track.value);
      }
      if (onClick) onClick(e);
    }
    return (
      <Link {...linkProps} className={className} onClick={handleClick} ref={ref}>
        {children}
      </Link>
    );
  }
);

TrackedLink.displayName = 'TrackedLink';

export default TrackedLink;
