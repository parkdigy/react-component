import React from 'react';
import { type PBoxProps } from '../PBox';
import type { PResponsiveValue } from '../@Common';
export interface PFlexProps extends Omit<PBoxProps, 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement>;
    row?: PResponsiveValue<boolean>;
    spacing?: PBoxProps['gap'];
    center?: PResponsiveValue<boolean>;
    centerJustifyContent?: PResponsiveValue<boolean>;
    centerCenter?: PResponsiveValue<boolean>;
    reverse?: PResponsiveValue<boolean>;
    wrap?: PResponsiveValue<boolean>;
}
