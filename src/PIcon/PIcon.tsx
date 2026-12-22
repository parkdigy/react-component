/********************************************************************************************************************
 * 아이콘 컴포넌트
 * - Material-UI의 Icon 컴포넌트를 사용하여 아이콘을 표시
 * - Material 아이콘 목록 URL : https://mui.com/material-ui/material-icons/
 * ******************************************************************************************************************/

import React, { useCallback, useMemo, useRef } from 'react';
import { Icon, type IconProps, type Theme, Tooltip } from '@mui/material';
import { type PIconProps as Props } from './PIcon.types';
import classNames from 'classnames';
import { contains } from '@pdg/compare';
import { PBaseComponent } from '../PBaseComponent';
import type { SystemCssProperties } from '@mui/system';
import { mergeSx, useBreakpointSxValue } from '@pdg/react-mui';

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
   * Use
   * ******************************************************************************************************************/

  const { breakpointColor, breakpointSize } = useBreakpointSxValue({
    breakpointColor: initColor,
    breakpointSize: initSize,
  });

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

      if (typeof breakpointSize === 'string' && contains(NamedFontSize, breakpointSize)) {
        fontSize = breakpointSize;
      } else {
        extraSx.fontSize = breakpointSize;
      }

      if (typeof breakpointColor === 'string' && contains(NamedColor, breakpointColor)) {
        color = breakpointColor;
      } else {
        extraSx.color = breakpointColor;
      }

      return (
        <PBaseComponent<IconProps>
          baseComponent={Icon}
          ref={contentIconRef}
          fontSize={fontSize}
          color={color}
          className={classNames('PIcon', className)}
          sx={mergeSx(sx, extraSx)}
          customCssProperties={['color', 'fontSize']}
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
  }, [InitChildren, className, contentIconRef, breakpointColor, breakpointSize, props, sx]);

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
