import React from 'react';
import { type PStackProps as Props } from './PStack.types';
import classNames from 'classnames';
import { PBox } from '../PBox';
import { useBreakpointValue } from '@pdg/react-mui';

export const PStack = ({
  className,
  row: initRow,
  span: initSpan,
  inline: initInline,
  center: initCenter,
  centerJustifyContent: initCenterJustifyContent,
  centerCenter: initCenterCenter,
  wrap: initWrap,
  reverse: initReverse,
  gap,
  spacing,
  flexWrap,
  alignItems,
  justifyContent,
  ...props
}: Props) => {
  const { row, span, inline, center, centerJustifyContent, centerCenter, wrap, reverse } = useBreakpointValue({
    row: initRow,
    span: initSpan,
    inline: initInline,
    center: initCenter,
    centerJustifyContent: initCenterJustifyContent,
    centerCenter: initCenterCenter,
    wrap: initWrap,
    reverse: initReverse,
  });

  return (
    <PBox
      className={classNames('PStack', className)}
      component={span ? 'span' : 'div'}
      display={inline ? 'inline-flex' : 'flex'}
      flexDirection={row ? (reverse ? 'row-reverse' : 'row') : reverse ? 'column-reverse' : 'column'}
      alignItems={alignItems ?? (center || centerCenter ? 'center' : undefined)}
      justifyContent={justifyContent ?? (centerJustifyContent || centerCenter ? 'center' : undefined)}
      gap={gap ?? spacing}
      flexWrap={flexWrap ?? (wrap ? 'wrap' : 'nowrap')}
      {...props}
    />
  );
};

export default PStack;
