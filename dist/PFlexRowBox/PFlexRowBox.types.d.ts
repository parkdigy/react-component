import React from 'react';
import { type PBoxProps } from '../PBox';
export interface PFlexRowBoxProps extends Omit<PBoxProps, 'ref' | 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement | HTMLSpanElement>;
    center?: boolean;
    centerHorizontal?: boolean;
    centerCenter?: boolean;
    inline?: boolean;
    span?: boolean;
    nowrap?: boolean;
    spacing?: number | string;
}
