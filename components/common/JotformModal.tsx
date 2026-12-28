import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import Modal from './Modal';
import SafeExternalLink from './SafeExternalLink';
import { JOTFORM_PRIVACY_URL, JOTFORM_UPDATES_URL } from '../../constants';
import { resolveSafeJotformUrl } from '../../utils/security';

export interface JotformModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  formUrl?: string;
}

export const JotformModal: React.FC<JotformModalProps> = ({
  isOpen,
  onClose,
  title = 'Stay Connected',
  subtitle = 'Get company updates, research and new product news from Kazira.io.',
  formUrl = JOTFORM_UPDATES_URL,
}) => {
  const safeFormUrl = resolveSafeJotformUrl(formUrl);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
    }
  }, [isOpen, safeFormUrl]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidthClassName="max-w-2xl">
      <div className="w-full flex flex-col">
        {subtitle && (
          <p className="text-sm text-black/60 mb-4 font-light leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className="relative w-full h-[520px] sm:h-[560px] rounded-xl border border-gray-200 bg-gray-50/50 shadow-inner overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50/90 z-10 transition-opacity">
              <Loader2 className="w-8 h-8 text-gold animate-spin mb-3" />
              <p className="text-xs font-mono text-black/50 uppercase tracking-widest">
                Loading Form...
              </p>
            </div>
          )}

          <iframe
            key={safeFormUrl}
            src={safeFormUrl}
            title={title}
            loading="lazy"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-none"
            onLoad={() => setIsLoading(false)}
          />
        </div>

        <div className="mt-4 pt-2 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-black/50">
          <span className="font-light">
            This form is hosted by Jotform. Please do not include patient details, health information, or other sensitive personal information.
          </span>
          <SafeExternalLink
            href={safeFormUrl}
            showIcon
            iconClassName="w-3.5 h-3.5 shrink-0"
            className="font-mono text-black/70 hover:text-gold transition-colors underline inline-flex items-center gap-1.5 font-medium whitespace-nowrap"
          >
            Open in new tab
          </SafeExternalLink>
        </div>
        <p className="mt-3 text-xs text-black/45 font-light">
          Read{' '}
          <SafeExternalLink href={JOTFORM_PRIVACY_URL} className="underline hover:text-gold">
            Jotform Privacy Policy
          </SafeExternalLink>{' '}
          before submitting the form.
        </p>
      </div>
    </Modal>
  );
};

export default JotformModal;