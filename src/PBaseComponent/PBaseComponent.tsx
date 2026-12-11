import React, { type ReactNode, useMemo } from 'react';
import { type _PBaseComponentInnerProps as Props } from './PBaseComponent.types';
import type { SystemCssProperties } from '@mui/system';
import { type SxProps, type Theme, useTheme } from '@mui/material';
import { PCommonBaseCssPropertyKeys } from '../@Common';
//#####################################
import type { AllSystemCSSProperties, ResponsiveStyleValue } from '@mui/system';

function parseSxValue<Name extends keyof AllSystemCSSProperties, Value>(
  name: Name,
  value: Value,
  callback: (value: Value) => AllSystemCSSProperties[Name]
): ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null;
function parseSxValue<T extends Theme, Name extends keyof SystemCssProperties<T>, Value>(
  theme: T,
  name: Name,
  value: Value,
  callback: (value: Value) => AllSystemCSSProperties[Name]
): SystemCssProperties<T>[Name];
function parseSxValue<T extends Theme, CssValue>(
  ...args:
    | [
        name: keyof AllSystemCSSProperties,
        value: ResponsiveStyleValue<CssValue> | null,
        callback: (value: CssValue) => CssValue,
      ]
    | [
        theme: T,
        name: keyof AllSystemCSSProperties,
        value: ResponsiveStyleValue<CssValue> | ((theme: T) => ResponsiveStyleValue<CssValue>) | null,
        callback: (value: CssValue) => CssValue,
      ]
): ResponsiveStyleValue<CssValue> | null {
  const [theme, , value, callback] = args.length === 3 ? ([undefined, ...args] as const) : args;
  const transform = (item: CssValue | null) => {
    if (item == null) return item;
    return callback(item);
  };

  const resolved =
    theme !== undefined && typeof value === 'function'
      ? (value as (theme: T) => ResponsiveStyleValue<CssValue>)(theme)
      : value;
  if (resolved == null) return resolved;
  if (Array.isArray(resolved)) return (resolved as readonly (CssValue | null)[]).map(transform);

  if (typeof resolved === 'object') {
    const breakpoints = resolved as Record<string, CssValue | null>;
    const result: Record<string, CssValue | null> = {};
    for (const [key, item] of Object.entries(breakpoints)) {
      result[key] = transform(item);
    }
    return result;
  }

  return callback(resolved as CssValue);
}

export const PBaseComponent = <P extends { children?: ReactNode; sx?: SxProps<Theme> }>({
  sx,
  children,
  color,
  bgcolor,
  backgroundColor,
  borderColor,
  borderTopColor,
  borderRightColor,
  borderBottomColor,
  borderLeftColor,
  outlineColor,
  ph,
  pv,
  mh,
  mv,
  fullSize,
  fullWidth,
  fullHeight,
  baseComponent: Component,
  customCssProperties,
  ...initProps
}: Props<P>) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const theme = useTheme();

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
        (colors as Record<string, unknown>)[key] = parseSxValue('color', value, (v) => {
          switch (v) {
            case 'primary':
              return theme.palette.primary.main;
            case 'secondary':
              return theme.palette.secondary.main;
            case 'error':
              return theme.palette.error.main;
            case 'info':
              return theme.palette.info.main;
            case 'success':
              return theme.palette.success.main;
            case 'warning':
              return theme.palette.warning.main;
            default:
              return v;
          }
        });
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
    theme.palette,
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
