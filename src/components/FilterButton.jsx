import React from 'react';
import SecondaryButton from './SecondaryButton';

const FilterButton = ({ line, selectedLine, onClick }) => {
  return (
    <SecondaryButton
      onClick={onClick}
      className={selectedLine === line ? "active" : ""}
    >
      {line}
    </SecondaryButton>
  );
};

export default FilterButton;
