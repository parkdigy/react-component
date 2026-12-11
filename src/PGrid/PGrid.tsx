import React from 'react';
import { type PGridProps as Props } from './PGrid.types';
import PBaseComponent from '../PBaseComponent';
import { Grid } from '@mui/material';

export const PGrid = ({ alignItems, justifyContent, center, centerJustifyContent, centerCenter, ...props }: Props) => {
  return (
    <PBaseComponent
      baseComponent={Grid}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerJustifyContent || centerCenter ? 'center' : undefined)}
      {...props}
    />
  );
};

export default PGrid;
