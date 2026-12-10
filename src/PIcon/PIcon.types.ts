import React from 'react';
import { type IconProps, type SxProps, type Theme, type TooltipProps } from '@mui/material';
import { type SvgIconComponent } from '@mui/icons-material';
import type { PBaseComponentProps } from '../PBaseComponent';
import type { SystemCssProperties } from '@mui/system';

export interface PIconProps extends Omit<PBaseComponentProps<IconProps>, 'ref' | 'size' | 'fontSize' | 'children'> {
  ref?: React.Ref<HTMLSpanElement>;
  size?: IconProps['fontSize'] | SystemCssProperties<Theme>['fontSize'];
  color?: IconProps['color'] | SystemCssProperties<Theme>['color'];
  children?: string | SvgIconComponent;
  tooltip?: TooltipProps['title'];
  tooltipPlacement?: TooltipProps['placement'];
  tooltipProps?: Omit<TooltipProps, 'title' | 'placement' | 'children'>;
}
