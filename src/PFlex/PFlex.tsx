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
  reverse: initReverse,
  wrap: initWrap,
  gap,
  ...props
}: Props) => {
  const { row, center, centerJustifyContent, centerCenter, reverse, wrap } = useBreakpointValue({
    row: initRow,
    center: initCenter,
    centerJustifyContent: initCenterJustifyContent,
    centerCenter: initCenterCenter,
    reverse: initReverse,
    wrap: initWrap,
  });

  return (
    <PBox
      className={classNames('PFlex', className)}
      component='div'
      display='flex'
      flexDirection={row ? (reverse ? 'row-reverse' : 'row') : reverse ? 'column-reverse' : 'column'}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerJustifyContent || centerCenter ? 'center' : undefined)}
      flexWrap={wrap ? 'wrap' : undefined}
      gap={gap ?? spacing}
      {...props}
    />
  );
};

export default PFlex;
