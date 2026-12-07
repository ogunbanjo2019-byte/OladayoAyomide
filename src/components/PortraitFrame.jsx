import { useState } from 'react';
export default function PortraitFrame({ className = '', compact = false }) {
  const [source, setSource] = useState('/portrait.jpg');

  return (
    <figure className={`portrait-frame relative ${compact ? 'portrait-frame--compact' : ''} ${className}`}>
      <div className="portrait-frame__mat absolute inset-0 translate-x-3 translate-y-3 rounded-[3px] border border-coral/50" aria-hidden="true" />
      <img
        src={source}
        onError={() => setSource('/portrait-placeholder.svg')}
        alt="Portrait space for Ogunbanjo Oladayo Ayomide"
        className="relative z-10 h-full w-full rounded-[3px] object-cover"
      />
    </figure>
  );
}
