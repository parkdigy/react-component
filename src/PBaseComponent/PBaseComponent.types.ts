import type { ComponentProps, ElementType, ReactNode } from 'react';
import type { PCommonBaseCssPropertyKeys, PCommonCssProperties, PCommonCssPropertyKeys } from '../@Common';
import type { SxProps, Theme } from '@mui/material';
import type { AllSystemCSSProperties, ResponsiveStyleValue } from '@mui/system/styleFunctionSx';

type Color = 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
type ResponsiveColor = ResponsiveStyleValue<Color | AllSystemCSSProperties['color']>;
type TColor = ResponsiveColor | ((theme: Theme) => ResponsiveColor) | null;

export type _PBaseComponentInnerProps<P extends ComponentProps<any> & { children?: ReactNode; sx?: SxProps<Theme> }> =
  Omit<
    PCommonCssProperties,
    | 'color'
    | 'bgcolor'
    | 'backgroundColor'
    | 'borderColor'
    | 'borderTopColor'
    | 'borderRightColor'
    | 'borderBottomColor'
    | 'borderLeftColor'
    | 'outlineColor'
  > &
    Omit<P, PCommonCssPropertyKeys> & {
      color?: TColor;
      bgcolor?: TColor;
      backgroundColor?: TColor;
      borderColor?: TColor;
      borderTopColor?: TColor;
      borderRightColor?: TColor;
      borderBottomColor?: TColor;
      borderLeftColor?: TColor;
      outlineColor?: TColor;
      baseComponent: ElementType<P>;
      customCssProperties?: PCommonBaseCssPropertyKeys[];
    };

export type PBaseComponentProps<P extends { children?: ReactNode; sx?: SxProps<Theme> }> = Omit<
  _PBaseComponentInnerProps<P>,
  'baseComponent'
>;
