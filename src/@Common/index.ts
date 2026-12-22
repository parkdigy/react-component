import type { SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material';
import type { ResponsiveStyleValue } from '@mui/system/styleFunctionSx';

/********************************************************************************************************************
 * PResponsiveValue
 * ******************************************************************************************************************/

export type PResponsiveValue<Value> =
  ResponsiveStyleValue<Value> | ((theme: Theme) => ResponsiveStyleValue<Value>) | null;

/********************************************************************************************************************
 * PCommonBaseCssPropertyKeys
 * ******************************************************************************************************************/
export const PCommonBaseCssPropertyKeys = [
  'border',
  'borderColor',
  'borderStyle',
  'borderWidth',
  'borderTop',
  'borderTopColor',
  'borderTopStyle',
  'borderTopWidth',
  'borderRight',
  'borderRightColor',
  'borderRightStyle',
  'borderRightWidth',
  'borderBottom',
  'borderBottomColor',
  'borderBottomStyle',
  'borderBottomWidth',
  'borderLeft',
  'borderLeftColor',
  'borderLeftStyle',
  'borderLeftWidth',
  'borderRadius',
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomLeftRadius',
  'borderBottomRightRadius',
  'outline',
  'outlineColor',
  'outlineStyle',
  'outlineWidth',
  'outlineOffset',
  'color',
  'backgroundColor',
  'bgcolor',
  'padding',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'p',
  'pt',
  'pr',
  'pb',
  'pl',
  'px',
  'py',
  'paddingX',
  'paddingY',
  'paddingInline',
  'paddingInlineStart',
  'paddingInlineEnd',
  'paddingBlock',
  'paddingBlockStart',
  'paddingBlockEnd',
  'margin',
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'marginX',
  'marginY',
  'm',
  'mt',
  'mr',
  'mb',
  'ml',
  'mx',
  'my',
  'marginInline',
  'marginInlineStart',
  'marginInlineEnd',
  'marginBlock',
  'marginBlockStart',
  'marginBlockEnd',
  'displayPrint',
  'display',
  'overflow',
  'overflowX',
  'overflowY',
  'overflowInline',
  'overflowWrap',
  'textOverflow',
  'visibility',
  'whiteSpace',
  'flexBasis',
  'flexDirection',
  'flexWrap',
  'justifyContent',
  'alignItems',
  'alignContent',
  'order',
  'flex',
  'flexGrow',
  'flexShrink',
  'alignSelf',
  'justifyItems',
  'justifySelf',
  'gap',
  'rowGap',
  'columnGap',
  'gridColumn',
  'gridRow',
  'gridAutoFlow',
  'gridAutoColumns',
  'gridAutoRows',
  'gridTemplateColumns',
  'gridTemplateRows',
  'gridTemplateAreas',
  'gridArea',
  'position',
  'zIndex',
  'top',
  'right',
  'bottom',
  'left',
  'boxShadow',
  'width',
  'maxWidth',
  'minWidth',
  'height',
  'maxHeight',
  'minHeight',
  'boxSizing',
  'font',
  'fontFamily',
  'fontSize',
  'fontStyle',
  'fontWeight',
  'letterSpacing',
  'textTransform',
  'lineHeight',
  'textAlign',
  'opacity',
  'fillOpacity',
  'floodOpacity',
  'stopOpacity',
  'strokeOpacity',
] as const;
export type PCommonBaseCssPropertyKeys = (typeof PCommonBaseCssPropertyKeys)[number];

/********************************************************************************************************************
 * PCommonCssProperties
 * ******************************************************************************************************************/
export const PCommonCssPropertyKeys = [
  ...PCommonBaseCssPropertyKeys,
  'ph',
  'pv',
  'mh',
  'mv',
  'fullWidth',
  'fullHeight',
  'fullSize',
] as const;
export type PCommonCssPropertyKeys = (typeof PCommonCssPropertyKeys)[number];

/********************************************************************************************************************
 * PCommonCssProperties
 * ******************************************************************************************************************/
export interface PCommonCssProperties extends Pick<SystemCssProperties<Theme>, PCommonBaseCssPropertyKeys> {
  ph?: SystemCssProperties<Theme>['px'];
  pv?: SystemCssProperties<Theme>['py'];
  mh?: SystemCssProperties<Theme>['mx'];
  mv?: SystemCssProperties<Theme>['my'];
  fullWidth?: PResponsiveValue<boolean>;
  fullHeight?: PResponsiveValue<boolean>;
  fullSize?: PResponsiveValue<boolean>;
}
