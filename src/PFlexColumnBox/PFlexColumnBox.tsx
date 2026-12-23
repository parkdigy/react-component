import React from 'react';
import { type PFlexColumnBoxProps as Props } from './PFlexColumnBox.types';
import classNames from 'classnames';
import { PBox } from '../PBox';
import { useBreakpointValue } from '@pdg/react-mui';

export const PFlexColumnBox = ({
  className,
  spacing,
  center: initCenter,
  centerVertical: initCenterVertical,
  centerCenter: initCenterCenter,
  alignItems,
  justifyContent,
  gap,
  reverse: initReverse,
  wrap: initWrap,
  ...props
}: Props) => {
  const { center, centerVertical, centerCenter, reverse, wrap } = useBreakpointValue({
    center: initCenter,
    centerVertical: initCenterVertical,
    centerCenter: initCenterCenter,
    reverse: initReverse,
    wrap: initWrap,
  });

  return (
    <PBox
      className={classNames('PFlexColumnBox', className)}
      component='div'
      display='flex'
      flexDirection={reverse ? 'column-reverse' : 'column'}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerVertical || centerCenter ? 'center' : undefined)}
      gap={gap ?? spacing}
      flexWrap={wrap ? 'wrap' : undefined}
      {...props}
    />
  );
};

export default PFlexColumnBox;
