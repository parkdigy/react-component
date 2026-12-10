/********************************************************************************************************************
 * 아이콘 컴포넌트
 * - Material-UI의 Icon 컴포넌트를 사용하여 아이콘을 표시
 * - Material 아이콘 목록 URL : https://mui.com/material-ui/material-icons/
 * ******************************************************************************************************************/

import React, { type CSSProperties, useCallback, useMemo, useRef, useState } from 'react';
import { Icon, type IconProps, type Theme, Tooltip } from '@mui/material';
import { type PIconProps as Props } from './PIcon.types';
import classNames from 'classnames';
import { contains } from '@pdg/compare';
import { finalStyleFontSize, getParentSize } from './PIcon.function.private';
import { useEventLayoutEffect, useFirstSkipChanged } from '@pdg/react-hook';
import { PBaseComponent } from '../PBaseComponent';
import type { SystemCssProperties } from '@mui/system';
import { mergeSx } from '../@Common';

const NamedFontSize = ['inherit', 'large', 'medium', 'small'] as const;
const NamedColor = [
  'inherit',
  'action',
  'disabled',
  'primary',
  'secondary',
  'error',
  'info',
  'success',
  'warning',
] as const;

const PIcon = ({
  ref,
  className,
  children: InitChildren,
  size: initSize,
  color: initColor,
  tooltip,
  tooltipPlacement = 'top',
  tooltipProps,
  sx,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Ref
   * ******************************************************************************************************************/

  const innerRef = useRef<HTMLSpanElement | null>(null);

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const contentIconRef = useCallback(
    (r: HTMLSpanElement | null) => {
      if (ref) {
        if (typeof ref === 'function') {
          ref(r);
        } else {
          ref.current = r;
        }
      }
      innerRef.current = r;
    },
    [ref]
  );

  const content = useMemo(() => {
    if (InitChildren === undefined) {
      return null;
    } else {
      const extraSx: SystemCssProperties<Theme> = {};

      let fontSize: IconProps['fontSize'] = undefined;
      let color: IconProps['color'] = undefined;

      if (typeof initSize === 'string' && contains(NamedFontSize, initSize)) {
        fontSize = initSize;
      } else {
        extraSx.fontSize = initSize;
      }

      if (typeof initColor === 'string' && contains(NamedColor, initColor)) {
        color = initColor;
      } else {
        extraSx.color = initColor;
      }

      return (
        <PBaseComponent<IconProps>
          baseComponent={Icon}
          ref={contentIconRef}
          fontSize={fontSize}
          color={color}
          className={classNames('PIcon', className)}
          sx={mergeSx(sx, extraSx)}
          {...props}
        >
          {typeof InitChildren === 'string' ? (
            InitChildren.replace(/[A-Z]/g, (letter, idx) => `${idx > 0 ? '_' : ''}${letter.toLowerCase()}`)
          ) : (
            <InitChildren />
          )}
        </PBaseComponent>
      );
    }
  }, [InitChildren, className, contentIconRef, initColor, initSize, props, sx]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return !content ? null : tooltip ? (
    <Tooltip title={tooltip} placement={tooltipPlacement} arrow {...tooltipProps}>
      {content}
    </Tooltip>
  ) : (
    content
  );
};

export default PIcon;
