import { type PIconProps } from '../PIcon';
import { type ReactNode } from 'react';
export interface PHelperProps extends Omit<PIconProps, 'ref' | 'children' | 'tooltip' | 'position'> {
    text: ReactNode;
    position?: 'left' | 'right';
    icon?: PIconProps['children'];
    children?: ReactNode;
}
