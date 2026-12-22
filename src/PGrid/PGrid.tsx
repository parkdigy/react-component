import React from 'react';
import { type PGridProps as Props } from './PGrid.types';
import PBaseComponent from '../PBaseComponent';
import { Grid } from '@mui/material';
import { useBreakpointValue } from '@pdg/react-mui';

export const PGrid = ({
  alignItems,
  justifyContent,
  center: initCenter,
  centerJustifyContent: initCenterJustifyContent,
  centerCenter: initCenterCenter,
  ...props
}: Props) => {
  const { center, centerJustifyContent, centerCenter } = useBreakpointValue({
    center: initCenter,
    centerJustifyContent: initCenterJustifyContent,
    centerCenter: initCenterCenter,
  });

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
