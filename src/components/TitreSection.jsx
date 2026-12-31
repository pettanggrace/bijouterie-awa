import React from 'react';

const TitreSection = ({ surtitre, titre }) => (
  <div className="text-center mb-10">
    <p className="uppercase tracking-[0.3em] text-sm font-semibold text-violet">{surtitre}</p>
    <h2 className="mt-2 font-serif font-semibold text-3xl lg:text-4xl tracking-tight">{titre}</h2>
    <span className="trait-dore block w-28 mx-auto mt-3" />
  </div>
);

export default TitreSection;
