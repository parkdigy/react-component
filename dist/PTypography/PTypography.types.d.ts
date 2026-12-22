import type { PBaseComponentProps } from '../PBaseComponent';
import type { Theme, TypographyProps } from '@mui/material';
import type { SystemCssProperties } from '@mui/system';
import type { PResponsiveValue } from '../@Common';
type TextSize = 'small' | 'medium' | 'large';
type FontSize = SystemCssProperties<Theme>['fontSize'];
export interface PTypographyProps extends Omit<PBaseComponentProps<TypographyProps>, 'fontSize'> {
    size?: TextSize | (string & Record<never, never>) | Exclude<FontSize, string>;
    fontSize?: TextSize | (string & Record<never, never>) | Exclude<FontSize, string>;
    center?: PResponsiveValue<boolean>;
    line?: PResponsiveValue<boolean>;
    bold?: PResponsiveValue<boolean>;
}
export {};
