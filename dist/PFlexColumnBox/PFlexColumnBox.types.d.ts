import React from 'react';
import { type PBoxProps } from '../PBox';
import type { PResponsiveValue } from '../@Common';
export interface PFlexColumnBoxProps extends Omit<PBoxProps, 'ref' | 'display' | 'flexDirection' | 'component'> {
    ref?: React.Ref<HTMLDivElement>;
    spacing?: PBoxProps['gap'];
    center?: PResponsiveValue<boolean>;
    centerVertical?: PResponsiveValue<boolean>;
    centerCenter?: PResponsiveValue<boolean>;
    reverse?: PResponsiveValue<boolean>;
    wrap?: PResponsiveValue<boolean>;
}
