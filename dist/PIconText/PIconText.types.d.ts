import React from 'react';
import { type PIconProps } from '../PIcon';
import { type PTextProps } from '../PText';
import type { PFlexRowBoxProps } from '../PFlexRowBox';
export interface PIconTextProps extends Omit<PFlexRowBoxProps, 'ref' | 'size' | 'fontSize' | 'component' | 'display' | 'alignItems' | 'justifyContents'> {
    ref?: React.Ref<HTMLDivElement>;
    size?: PTextProps['size'];
    icon?: PIconProps['children'];
    iconMarginRight?: string | number;
    iconProps?: Partial<Omit<PIconProps, 'children' | 'ref'>>;
    textProps?: Omit<PTextProps, 'children' | 'ref' | 'helper'>;
    helper?: PTextProps['helper'];
}
