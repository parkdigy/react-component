import React from 'react';
import { type IconProps, type Theme, type TooltipProps } from '@mui/material';
import { type SvgIconComponent } from '@mui/icons-material';
import type { PBaseComponentProps } from '../PBaseComponent';
import type { AllSystemCSSProperties, ResponsiveStyleValue } from '@mui/system/styleFunctionSx';
type IconSize = Exclude<IconProps['fontSize'], undefined>;
type ResponsiveIconSize = ResponsiveStyleValue<IconSize | AllSystemCSSProperties['fontSize']>;
type IconColor = Exclude<IconProps['color'], undefined>;
type ResponsiveIconColor = ResponsiveStyleValue<IconColor | AllSystemCSSProperties['color']>;
export interface PIconProps extends Omit<PBaseComponentProps<IconProps>, 'ref' | 'size' | 'fontSize' | 'children'> {
    ref?: React.Ref<HTMLSpanElement>;
    size?: ResponsiveIconSize | ((theme: Theme) => ResponsiveIconSize) | null;
    color?: ResponsiveIconColor | ((theme: Theme) => ResponsiveIconColor) | null;
    children?: string | SvgIconComponent;
    tooltip?: TooltipProps['title'];
    tooltipPlacement?: TooltipProps['placement'];
    tooltipProps?: Omit<TooltipProps, 'title' | 'placement' | 'children'>;
}
export {};
