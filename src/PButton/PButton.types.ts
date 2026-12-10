import React from 'react';
import { type ButtonProps, type TooltipProps } from '@mui/material';
import { type PIconProps } from '../PIcon';
import type { PBaseComponentProps } from '../PBaseComponent';

export interface PButtonProps extends Omit<
  PBaseComponentProps<ButtonProps>,
  'ref' | 'startIcon' | 'endIcon' | 'color'
> {
  ref?: React.Ref<HTMLButtonElement>;
  color?: ButtonProps['color'] | string;
  startIcon?: PIconProps['children'];
  startIconMarginLeft?: number | string;
  startIconMarginRight?: number | string;
  startIconProps?: Omit<PIconProps, 'children'>;
  endIcon?: PIconProps['children'];
  endIconMarginLeft?: number | string;
  endIconMarginRight?: number | string;
  endIconProps?: Omit<PIconProps, 'children'>;
  tooltip?: TooltipProps['title'];
  tooltipPlacement?: TooltipProps['placement'];
  tooltipProps?: Omit<TooltipProps, 'title' | 'placement' | 'children'>;
}
