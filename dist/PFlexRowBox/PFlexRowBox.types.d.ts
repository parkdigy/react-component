import React from 'react';
import { type PBoxProps } from '../PBox';
import type { PResponsiveValue } from '../@Common';
export interface PFlexRowBoxProps extends Omit<PBoxProps, 'ref' | 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement | HTMLSpanElement>;
    center?: PResponsiveValue<boolean>;
    centerHorizontal?: PResponsiveValue<boolean>;
    centerCenter?: PResponsiveValue<boolean>;
    inline?: PResponsiveValue<boolean>;
    span?: PResponsiveValue<boolean>;
    nowrap?: PResponsiveValue<boolean>;
    spacing?: PBoxProps['gap'];
    reverse?: PResponsiveValue<boolean>;
}
