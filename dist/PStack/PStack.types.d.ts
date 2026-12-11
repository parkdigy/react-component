import React from 'react';
import { type PBoxProps } from '../PBox';
export interface PStackProps extends Omit<PBoxProps, 'ref' | 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement | HTMLSpanElement>;
    row?: boolean;
    center?: boolean;
    centerJustifyContent?: boolean;
    centerCenter?: boolean;
    inline?: boolean;
    span?: boolean;
    wrap?: boolean;
    spacing?: number | string;
}
