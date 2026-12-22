import { type ReactNode } from 'react';
import { type PTextProps } from '../PText';
export interface PNumberTextProps extends Omit<PTextProps, 'children' | 'prefix'> {
    children?: string | number | null;
    value?: string | number | null;
    decimalOpacity?: PTextProps['opacity'];
    prefix?: ReactNode;
    prefixOpacity?: PTextProps['opacity'];
    suffix?: ReactNode;
    suffixOpacity?: PTextProps['opacity'];
}
