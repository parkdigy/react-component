import React, { useMemo } from 'react';
import classNames from 'classnames';
import { Button, Tooltip } from '@mui/material';
import { type PButtonProps as Props } from './PButton.types';
import PIcon, { type PIconProps } from '../PIcon';
import { contains } from '@pdg/compare';
import { PFlexRowBox } from '../PFlexRowBox';
import { PBaseComponent } from '../PBaseComponent';
import { mergeSx, useBreakpointSxValue, useParseSxValue } from '@pdg/react-mui';
import Color from 'color';

const NamedColor = ['inherit', 'primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

const PButton = ({
  variant,
  size,
  children,
  className,
  sx,
  color: initColor,
  borderColor,
  bgcolor: initBgcolor,
  backgroundColor,
  disabled,
  startIcon,
  startIconMarginLeft,
  startIconMarginRight,
  startIconProps: initStartIconProps,
  endIcon,
  endIconMarginLeft,
  endIconMarginRight,
  endIconProps: initEndIconProps,
  tooltip,
  tooltipPlacement = 'top',
  tooltipProps,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const parseSxValue = useParseSxValue();
  const color = useBreakpointSxValue(initColor);
  const bgcolor = useBreakpointSxValue(initBgcolor ?? backgroundColor);

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const { sx: startIconSx, ...startIconProps } = initStartIconProps ?? ({} as PIconProps);
  const { sx: endIconSx, ...endIconProps } = initEndIconProps ?? ({} as PIconProps);

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const extraProps = useMemo(() => {
    const extraProps: Pick<Props, 'color' | 'sx'> = { sx };
    if (typeof color === 'string' && contains(NamedColor, color)) {
      extraProps.color = color;
    } else {
      switch (variant) {
        case 'contained':
          if (color != null && bgcolor != null) {
            extraProps.sx = mergeSx(
              {
                color,
                bgcolor,
                '&:hover': { backgroundColor: parseSxValue('bgcolor', bgcolor, (v) => Color(v).darken(0.1).hexa()) },
              },
              sx
            );
          } else if (color != null) {
            extraProps.sx = mergeSx(
              {
                color: '#fff',
                bgcolor: color,
                '&:hover': { backgroundColor: parseSxValue('color', color, (v) => Color(v).darken(0.1).hexa()) },
              },
              sx
            );
          } else if (bgcolor != null) {
            extraProps.sx = mergeSx(
              {
                color: '#fff',
                bgcolor: bgcolor,
                '&:hover': { backgroundColor: parseSxValue('bgcolor', bgcolor, (v) => Color(v).darken(0.1).hexa()) },
              },
              sx
            );
          }
          break;
        case 'outlined':
        case undefined:
          if (color != null) {
            extraProps.sx = mergeSx(
              {
                color,
                borderColor: borderColor ?? color,
                '&:hover': { backgroundColor: parseSxValue('color', color, (v) => Color(v).alpha(0.03).hexa()) },
              },
              sx
            );
          }
          break;
        case 'text':
          if (color != null) {
            extraProps.sx = mergeSx(
              {
                color,
                '&:hover': { backgroundColor: parseSxValue('color', color, (v) => Color(v).alpha(0.03).hexa()) },
              },
              sx
            );
          }
          break;
      }
    }
    return extraProps;
  }, [bgcolor, borderColor, color, parseSxValue, sx, variant]);

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  // const color = contains(NamedColor, initColor) ? initColor : undefined;

  const content = (
    <PBaseComponent
      baseComponent={Button}
      variant={variant}
      size={size}
      // color={color}
      disabled={disabled}
      className={classNames(className, 'PButton')}
      customCssProperties={['color']}
      // sx={mergeSx(
      //   initSx,
      //   color === undefined && initColor != null
      //     ? variant === 'contained'
      //       ? {
      //           ...initSx,
      //           color: '#fff',
      //           // bg: initColor,
      //           '&:hover': {
      //             color: '#fff',
      //             // backgroundColor: darken(initColor, 0.2),
      //           },
      //         }
      //       : {
      //           ...initSx,
      //           // color: color ? undefined : initColor,
      //           // borderColor: color ? undefined : initColor,
      //           // '&:hover': {
      //           //   borderColor: color ? undefined : initColor ? darken(initColor, 0.2) : undefined,
      //           // },
      //         }
      //     : undefined
      // )}
      {...props}
      {...extraProps}
    >
      <PFlexRowBox center inline nowrap>
        {startIcon && (
          <PIcon
            className='PButton-StartIcon'
            size={size}
            sx={mergeSx(
              {
                marginLeft: startIconMarginLeft ?? (variant !== 'text' && children ? '-0.15em' : undefined),
                marginRight: startIconMarginRight ?? (children ? '0.2em' : undefined),
              },
              startIconSx
            )}
            {...startIconProps}
          >
            {startIcon}
          </PIcon>
        )}
        <div
          style={{
            fontSize:
              size === 'small' ? '0.7rem' : size === 'medium' ? undefined : size === 'large' ? '1.0rem' : undefined,
          }}
        >
          {children}
        </div>
        {endIcon && (
          <PIcon
            className='PButton-EndIcon'
            size={size}
            sx={mergeSx(
              {
                marginLeft: endIconMarginLeft ?? (children ? '0.2em' : undefined),
                marginRight: endIconMarginRight ?? (variant !== 'text' && children ? '-0.15em' : undefined),
              },
              endIconSx
            )}
            {...endIconProps}
          >
            {endIcon}
          </PIcon>
        )}
      </PFlexRowBox>
    </PBaseComponent>
  );

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return tooltip ? (
    <Tooltip title={tooltip} placement={tooltipPlacement} arrow {...tooltipProps}>
      {content}
    </Tooltip>
  ) : (
    content
  );
};

export default PButton;
