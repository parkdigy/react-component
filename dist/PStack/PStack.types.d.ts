import React from 'react';
import { type PBoxProps } from '../PBox';
import type { PResponsiveValue } from '../@Common';
export interface PStackProps extends Omit<PBoxProps, 'ref' | 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement | HTMLSpanElement>;
    row?: PResponsiveValue<boolean>;
    center?: PResponsiveValue<boolean>;
    centerJustifyContent?: PResponsiveValue<boolean>;
    centerCenter?: PResponsiveValue<boolean>;
    inline?: PResponsiveValue<boolean>;
    span?: PResponsiveValue<boolean>;
    wrap?: PResponsiveValue<boolean>;
    reverse?: PResponsiveValue<boolean>;
    spacing?: PBoxProps['gap'];
}
