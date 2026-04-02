import React from 'react';
import './Watermark.css';
import { Info } from 'lucide-react';

export function Watermark() {
  return (
    <div className="locallift-watermark">
      <Info size={14} className="watermark-icon" />
      <span>Concept Demo by <strong>LocalLift Web Studios</strong></span>
    </div>
  );
}
