import React from 'react';
import { type PFlexProps as Props } from './PFlex.types';
import classNames from 'classnames';
import { PBox } from '../PBox';
import { useBreakpointValue } from '@pdg/react-mui';

export const PFlex = ({
  className,
  row: initRow = false,
  spacing,
  center: initCenter,
  centerJustifyContent: initCenterJustifyContent,
  centerCenter: initCenterCenter,
  alignItems,
  justifyContent,
  gap,
  ...props
}: Props) => {
  const { row, center, centerJustifyContent, centerCenter } = useBreakpointValue({
    row: initRow,
    center: initCenter,
    centerJustifyContent: initCenterJustifyContent,
    centerCenter: initCenterCenter,
  });

  return (
    <PBox
      className={classNames('PFlex', className)}
      component='div'
      display='flex'
      flexDirection={row ? 'row' : 'column'}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerJustifyContent || centerCenter ? 'center' : undefined)}
      gap={gap ?? spacing}
      {...props}
    />
  );
};

export default PFlex;
