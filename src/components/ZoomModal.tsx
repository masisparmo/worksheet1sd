import type { SubjectDetail } from '../types/worksheet';
import { Modal } from './Modal';
import { SafeImage } from './SafeImage';

interface ZoomModalProps {
  subject: SubjectDetail | null;
  onClose: () => void;
}

export function ZoomModal({ subject, onClose }: ZoomModalProps) {
  return (
    <Modal
      open={subject !== null}
      onClose={onClose}
      title={
        subject
          ? `Pratinjau Halaman Asli — ${subject.badge}`
          : 'Pratinjau Halaman 16 pt'
      }
      maxWidthClass="max-w-2xl"
    >
      {subject && (
        <SafeImage
          src={subject.imageSrc}
          alt={`Pratinjau diperbesar ${subject.badge}`}
          fallbackLabel={subject.badge}
          className="mx-auto h-auto w-full max-w-full rounded-xl border border-slate-200"
        />
      )}
    </Modal>
  );
}
