'use client';

import React from 'react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';

export function RotateTokenModal({
  isOpen,
  isRotating,
  onClose,
  onConfirm,
}: {
  isOpen: boolean;
  isRotating: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !isRotating && onClose()}
      title="Regenerate Emergency QR Code?"
      description="Your current QR code will stop working immediately. Printed or saved copies will show 'not found'. Continue?"
      isDestructive={true}
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isRotating} className="min-h-[44px]">
            Keep Current Token
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm} isLoading={isRotating} disabled={isRotating} className="min-h-[44px]">
            Regenerate Token
          </Button>
        </div>
      }
    >
      <p className="py-2 text-xs text-text-body-secondary">
        Regenerating your token invalidates all printed cards immediately. You will need to download and reprint your emergency ID card.
      </p>
    </Modal>
  );
}
