import React, { type ReactNode, useMemo } from 'react';
import { type _PBaseComponentInnerProps as Props } from './PBaseComponent.types';
import type { SystemCssProperties } from '@mui/system';
import { type SxProps, type Theme } from '@mui/material';
import { PCommonBaseCssPropertyKeys } from '../@Common';
import { useParseSxValue, useBreakpointSxValue, useBreakpointValue } from '@pdg/react-mui';

export const PBaseComponent = <P extends { children?: ReactNode; sx?: SxProps<Theme> }>({
  sx,
  children,
  color: initColor,
  bgcolor: initBgcolor,
  backgroundColor: initBackgroundColor,
  borderColor: initBorderColor,
  borderTopColor: initBorderTopColor,
  borderRightColor: initBorderRightColor,
  borderBottomColor: initBorderBottomColor,
  borderLeftColor: initBorderLeftColor,
  outlineColor: initOutlineColor,
  ph,
  pv,
  mh,
  mv,
  fullSize: initFullSize,
  fullWidth: initFullWidth,
  fullHeight: initFullHeight,
  baseComponent: Component,
  customCssProperties,
  ...initProps
}: Props<P>) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const parseSxValue = useParseSxValue();

  const {
    color,
    bgcolor,
    backgroundColor,
    borderColor,
    borderTopColor,
    borderRightColor,
    borderBottomColor,
    borderLeftColor,
    outlineColor,
  } = useBreakpointSxValue({
    color: initColor,
    bgcolor: initBgcolor,
    backgroundColor: initBackgroundColor,
    borderColor: initBorderColor,
    borderTopColor: initBorderTopColor,
    borderRightColor: initBorderRightColor,
    borderBottomColor: initBorderBottomColor,
    borderLeftColor: initBorderLeftColor,
    outlineColor: initOutlineColor,
  });

  const { fullSize, fullWidth, fullHeight } = useBreakpointValue({
    fullSize: initFullSize,
    fullWidth: initFullWidth,
    fullHeight: initFullHeight,
  });

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const colors = useMemo(() => {
    const colors = {
      color,
      bgcolor,
      backgroundColor,
      borderColor,
      borderTopColor,
      borderRightColor,
      borderBottomColor,
      borderLeftColor,
      outlineColor,
    };

    Object.entries(colors).forEach(([key, value]) => {
      if (value === undefined) {
        delete colors[key as keyof typeof colors];
      } else if (!customCssProperties?.includes('color')) {
        (colors as Record<string, unknown>)[key] = parseSxValue(
          key as
            | 'color'
            | 'bgcolor'
            | 'backgroundColor'
            | 'borderColor'
            | 'borderTopColor'
            | 'borderRightColor'
            | 'borderBottomColor'
            | 'borderLeftColor'
            | 'outlineColor',
          value,
          (v) => {
            switch (v) {
              case 'primary':
              case 'secondary':
              case 'error':
              case 'info':
              case 'success':
              case 'warning':
                return `${v}.main`;
              default:
                return v;
            }
          }
        );
      }
    });

    return colors;
  }, [
    color,
    bgcolor,
    backgroundColor,
    borderColor,
    borderTopColor,
    borderRightColor,
    borderBottomColor,
    borderLeftColor,
    outlineColor,
    customCssProperties,
    parseSxValue,
  ]);

  const props = useMemo(() => {
    const extraSx: SystemCssProperties<Theme> = {};
    const componentProps: Record<string, any> = {};

    const allProps = { ...initProps, ...colors };
    for (const key of Object.keys(allProps)) {
      const value = allProps[key as keyof typeof allProps];
      if (value === undefined) continue;

      if (PCommonBaseCssPropertyKeys.includes(key as any)) {
        if (customCssProperties?.includes(key as any)) {
          componentProps[key] = value;
        } else {
          (extraSx as Record<string, unknown>)[key] = value;
        }
      } else {
        componentProps[key] = value;
      }
    }

    if (ph != null) {
      extraSx.paddingLeft = ph;
      extraSx.paddingRight = ph;
    }
    if (pv != null) {
      extraSx.paddingTop = pv;
      extraSx.paddingBottom = pv;
    }
    if (mh != null) {
      extraSx.marginLeft = mh;
      extraSx.marginRight = mh;
    }
    if (mv != null) {
      extraSx.marginTop = mv;
      extraSx.marginBottom = mv;
    }
    if (fullWidth || fullSize) {
      extraSx.width = '100%';
    }
    if (fullHeight || fullSize) {
      extraSx.height = '100%';
    }

    return {
      sx: sx ? [...(Array.isArray(sx) ? sx : sx ? [sx] : []), extraSx] : [extraSx],
      ...componentProps,
    };
  }, [ph, pv, mh, mv, fullWidth, fullSize, fullHeight, sx, initProps, colors, customCssProperties]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  const BaseComponent = Component as React.ElementType;

  return <BaseComponent {...props}>{children}</BaseComponent>;
};

export default PBaseComponent;
