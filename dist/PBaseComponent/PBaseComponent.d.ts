import React, { type ReactNode } from 'react';
import { type _PBaseComponentInnerProps as Props } from './PBaseComponent.types';
import { type SxProps, type Theme } from '@mui/material';
export declare const PBaseComponent: <P extends {
    children?: ReactNode;
    sx?: SxProps<Theme>;
}>({ sx, children, color: initColor, bgcolor: initBgcolor, backgroundColor: initBackgroundColor, borderColor: initBorderColor, borderTopColor: initBorderTopColor, borderRightColor: initBorderRightColor, borderBottomColor: initBorderBottomColor, borderLeftColor: initBorderLeftColor, outlineColor: initOutlineColor, ph, pv, mh, mv, fullSize: initFullSize, fullWidth: initFullWidth, fullHeight: initFullHeight, baseComponent: Component, customCssProperties, ...initProps }: Props<P>) => React.JSX.Element;
export default PBaseComponent;
