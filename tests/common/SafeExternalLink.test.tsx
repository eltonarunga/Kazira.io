import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SafeExternalLink from '../../components/common/SafeExternalLink';

describe('SafeExternalLink', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders HTTPS links with noopener noreferrer and accessible new-tab text', () => {
    render(
      <SafeExternalLink href="https://kazira.io" showIcon>
        Kazira
      </SafeExternalLink>,
    );

    const link = screen.getByRole('link', { name: /Kazira/ });
    expect(link).toHaveAttribute('href', 'https://kazira.io');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText(/opens in a new tab/i)).toBeInTheDocument();
  });

  it('renders unsafe URLs as inert text without an anchor element', () => {
    render(<SafeExternalLink href="javascript:alert(1)">Blocked</SafeExternalLink>);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('Blocked')).toBeInTheDocument();
  });
});
