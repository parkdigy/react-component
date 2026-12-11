import React from 'react';
import { type ButtonProps, type Theme, type TooltipProps } from '@mui/material';
import { type PIconProps } from '../PIcon';
import type { PBaseComponentProps } from '../PBaseComponent';
import type { AllSystemCSSProperties, ResponsiveStyleValue } from '@mui/system/styleFunctionSx';
type ButtonColor = Exclude<ButtonProps['color'], undefined>;
type ResponsiveButtonColor = ResponsiveStyleValue<ButtonColor | AllSystemCSSProperties['color']>;
export interface PButtonProps extends Omit<PBaseComponentProps<ButtonProps>, 'ref' | 'startIcon' | 'endIcon' | 'color'> {
    ref?: React.Ref<HTMLButtonElement>;
    color?: ResponsiveButtonColor | ((theme: Theme) => ResponsiveButtonColor) | null;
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
export {};
