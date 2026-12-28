import React from 'react';
import { ExternalLink } from 'lucide-react';
import { isSafeHttpsUrl } from '../../utils/security';

export interface SafeExternalLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  href: string;
  showIcon?: boolean;
  iconClassName?: string;
  children: React.ReactNode;
}

/**
 * Renders an external HTTPS link with enforced tabnabbing protection
 * and scheme validation. Non-HTTPS or malformed URLs render as inert text.
 */
const SafeExternalLink: React.FC<SafeExternalLinkProps> = ({
  href,
  showIcon = false,
  iconClassName = 'w-3 h-3 shrink-0',
  children,
  className = '',
  ...rest
}) => {
  if (!isSafeHttpsUrl(href)) {
    return <span className={className}>{children}</span>;
  }

  return (
    <a
      href={href.trim()}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
      {showIcon && <ExternalLink className={iconClassName} aria-hidden="true" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
};

export default SafeExternalLink;
