import type { ComponentProps, ElementType, ReactNode } from 'react';
import type { PCommonCssProperties, PCommonCssPropertyKeys } from '../@Common';
import type { SxProps, Theme } from '@mui/material';

export type _PBaseComponentInnerProps<P extends ComponentProps<any> & { sx?: SxProps<Theme> }> = PCommonCssProperties &
  Omit<P, PCommonCssPropertyKeys> & {
    baseComponent: ElementType<P>;
  };

export type PBaseComponentProps<P extends { children?: ReactNode; sx?: SxProps<Theme> }> = Omit<
  _PBaseComponentInnerProps<P>,
  'baseComponent'
>;
