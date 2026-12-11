import React, { type ReactNode } from 'react';
import { type PHelperProps } from '../PHelper';
import type { PTypographyProps } from '../PTypography';
export interface PTextProps extends Omit<PTypographyProps, 'ref'> {
    ref?: React.Ref<HTMLSpanElement>;
    helper?: ReactNode | PHelperProps;
}
