import React from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface TimboLogoProps {
  size?: number;
  className?: string;
}

export const OFFICIAL_LOGO_URL = resolveAssetUrl(
  'assets/aistudio/Code_Generated_Image_1__c6a7a0a8.png'
);

export const TimboLogo: React.FC<TimboLogoProps> = ({
  size = 30,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl overflow-hidden border shrink-0 bg-white ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: 'var(--border-subtle)',
      }}
    >
      <img
        src={OFFICIAL_LOGO_URL}
        alt="timbo studio logo"
        className="w-[82%] h-[82%] object-contain select-none"
        draggable={false}
      />
    </span>
  );
};
