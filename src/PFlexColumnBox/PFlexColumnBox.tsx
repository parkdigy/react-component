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
  ...props
}: Props) => {
  const { center, centerVertical, centerCenter } = useBreakpointValue({
    center: initCenter,
    centerVertical: initCenterVertical,
    centerCenter: initCenterCenter,
  });

  return (
    <PBox
      className={classNames('PFlexColumnBox', className)}
      component='div'
      display='flex'
      flexDirection='column'
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerVertical || centerCenter ? 'center' : undefined)}
      gap={gap ?? spacing}
      {...props}
    />
  );
};

export default PFlexColumnBox;
