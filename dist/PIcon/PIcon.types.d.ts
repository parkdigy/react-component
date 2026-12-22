import React from 'react';
import { type IconProps, type TooltipProps } from '@mui/material';
import { type SvgIconComponent } from '@mui/icons-material';
import type { PBaseComponentProps } from '../PBaseComponent';
import type { AllSystemCSSProperties } from '@mui/system/styleFunctionSx';
import type { PResponsiveValue } from '../@Common';
type IconSize = Exclude<IconProps['fontSize'], undefined>;
type IconColor = Exclude<IconProps['color'], undefined>;
export interface PIconProps extends Omit<PBaseComponentProps<IconProps>, 'ref' | 'size' | 'fontSize' | 'children'> {
    ref?: React.Ref<HTMLSpanElement>;
    size?: PResponsiveValue<IconSize | AllSystemCSSProperties['fontSize']>;
    color?: PResponsiveValue<IconColor | AllSystemCSSProperties['color']>;
    children?: string | SvgIconComponent;
    tooltip?: TooltipProps['title'];
    tooltipPlacement?: TooltipProps['placement'];
    tooltipProps?: Omit<TooltipProps, 'title' | 'placement' | 'children'>;
}
export {};
