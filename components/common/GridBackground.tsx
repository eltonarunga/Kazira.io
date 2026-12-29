import React from 'react';

const GridBackground: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 opacity-20 pointer-events-none">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]" />
  </div>
);

export default GridBackground;
