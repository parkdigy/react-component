import type { PBaseComponentProps } from '../PBaseComponent';
import type { GridProps } from '@mui/material';
import type { PResponsiveValue } from '../@Common';
export interface PGridProps extends PBaseComponentProps<GridProps> {
    center?: PResponsiveValue<boolean>;
    centerJustifyContent?: PResponsiveValue<boolean>;
    centerCenter?: PResponsiveValue<boolean>;
}
