import { useRef, useState } from 'react';
import { ArrowUpRight, ScanLine, X } from 'lucide-react';
import { useModalBehavior } from '../../../hooks/useModalBehavior';

export const KUULA_URL = 'https://kuula.co/share/Lw2xh/collection/7dVyd';

// Don't load Kuula on site entry. Mount the viewer only while its dialog is open.
export function KuulaViewer({ compact = false }: { compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const close = () => dialog.current?.close();
  useModalBehavior(open, close);

  return (
    <>
      <button
        className={compact ? 'tour-360' : 'tour-action'}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Vào tour 360°"
        onClick={() => {
          dialog.current?.showModal();
          setLoading(true);
          setOpen(true);
        }}
      >
        <ScanLine size={20} aria-hidden="true" />
        {compact ? '360°' : 'Vào tour 360°'}
        {!compact && <ArrowUpRight size={19} aria-hidden="true" />}
      </button>
      <dialog
        ref={dialog}
        aria-label="Tour 360° Vinhomes Mỹ Lâm"
        className="tour-viewer"
        onClose={() => setOpen(false)}
      >
        <div className="tour-viewer-bar">
          <button type="button" aria-label="Đóng tour 360°" onClick={close}>
            <X aria-hidden="true" size={20} /> Quay lại
          </button>
          <span>Mỹ Lâm · 360°</span>
          <a href={KUULA_URL} target="_blank" rel="noopener noreferrer">
            Mở trên Kuula <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        {open && loading && (
          <p className="tour-loading" role="status">
            Đang mở tour 360°…
          </p>
        )}
        {open && (
          <iframe
            onLoad={() => setLoading(false)}
            src={KUULA_URL}
            title="Vinhomes Mỹ Lâm · Tham quan 360° trên Kuula"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </dialog>
    </>
  );
}
