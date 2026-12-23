import React from 'react';
import { type PFlexRowBoxProps as Props } from './PFlexRowBox.types';
import classNames from 'classnames';
import { PBox } from '../PBox';
import { useBreakpointValue } from '@pdg/react-mui';

export const PFlexRowBox = ({
  className,
  span: initSpan,
  inline: initInline,
  center: initCenter,
  centerHorizontal: initCenterHorizontal,
  centerCenter: initCenterCenter,
  gap,
  spacing,
  flexWrap,
  nowrap: initNowrap,
  alignItems,
  justifyContent,
  reverse: initReverse,
  ...props
}: Props) => {
  const { span, inline, center, centerHorizontal, centerCenter, nowrap, reverse } = useBreakpointValue({
    span: initSpan,
    inline: initInline,
    center: initCenter,
    centerHorizontal: initCenterHorizontal,
    centerCenter: initCenterCenter,
    nowrap: initNowrap,
    reverse: initReverse,
  });

  return (
    <PBox
      className={classNames('PFlexRowBox', className)}
      component={span ? 'span' : 'div'}
      display={inline ? 'inline-flex' : 'flex'}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerHorizontal || centerCenter ? 'center' : undefined)}
      gap={gap ?? spacing}
      flexWrap={flexWrap ?? (nowrap ? 'nowrap' : 'wrap')}
      flexDirection={reverse ? 'row-reverse' : 'row'}
      {...props}
    />
  );
};

export default PFlexRowBox;
