import { type PIconProps } from '../PIcon';
import { type ReactNode } from 'react';
import type { PResponsiveValue } from '../@Common';
export interface PHelperProps extends Omit<PIconProps, 'ref' | 'children' | 'tooltip' | 'position'> {
    text: ReactNode;
    position?: PResponsiveValue<'left' | 'right'>;
    icon?: PIconProps['children'];
    children?: ReactNode;
}
