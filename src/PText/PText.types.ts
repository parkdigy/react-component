import React, { type ReactNode } from 'react';
import { type PHelperProps } from '../PHelper';
import type { PTypographyProps } from '../PTypography';

export interface PTextProps extends Omit<PTypographyProps, 'ref' | 'size' | 'fontSize'> {
  ref?: React.Ref<HTMLSpanElement>;
  size?: 'inherit' | 'large' | 'medium' | 'small' | number | string;
  helper?: ReactNode | PHelperProps;
  line?: boolean;
  center?: boolean;
}
