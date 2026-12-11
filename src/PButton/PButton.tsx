import React, { useMemo } from 'react';
import classNames from 'classnames';
import { Box, Button, type ButtonProps, darken, lighten, Tooltip, useTheme } from '@mui/material';
import { type PButtonProps as Props } from './PButton.types';
import PIcon from '../PIcon';
import { contains } from '@pdg/compare';
import { PFlexRowBox } from '../PFlexRowBox';
import { PBaseComponent } from '../PBaseComponent';
import { mergeSx } from '@pdg/react-mui';

const NamedColor = ['inherit', 'primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

const PButton = ({
  variant,
  size,
  children,
  className,
  sx,
  color,
  borderColor,
  bgcolor: initBgcolor,
  backgroundColor,
  disabled,
  startIcon,
  startIconMarginLeft,
  startIconMarginRight,
  startIconProps,
  endIcon,
  endIconMarginLeft,
  endIconMarginRight,
  endIconProps,
  tooltip,
  tooltipPlacement = 'top',
  tooltipProps,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const theme = useTheme();

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const extraProps = useMemo(() => {
    const extraProps: Pick<Props, 'color' | 'sx'> = { sx };
    if (typeof color === 'string' && contains(NamedColor, color)) {
      extraProps.color = color;
    } else {
      const bgcolor = initBgcolor ?? backgroundColor;

      switch (variant) {
        case 'contained':
          if (color != null && bgcolor != null) {
            extraProps.sx = mergeSx({ color, bgcolor }, sx);
          } else if (color != null) {
            extraProps.sx = mergeSx({ color: '#fff', bgcolor: color }, sx);
          } else if (bgcolor != null) {
            extraProps.sx = mergeSx({ color: '#fff', bgcolor: bgcolor }, sx);
          }
          break;
        case 'outlined':
        case undefined:
          if (color != null) {
            extraProps.sx = mergeSx({ color, borderColor: borderColor ?? color }, sx);
          }
          break;
        case 'text':
          if (color != null) {
            extraProps.sx = mergeSx({ color, '&:hover': { backgroundColor: lighten('#000', 0.7) } }, sx);
          }
          break;
      }
    }
    return extraProps;
  }, [backgroundColor, borderColor, color, initBgcolor, sx, variant]);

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
            style={{
              marginLeft: startIconMarginLeft ?? (variant !== 'text' && children ? '-0.15em' : undefined),
              marginRight: startIconMarginRight ?? (children ? '0.2em' : undefined),
              ...startIconProps?.style,
            }}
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
            style={{
              marginLeft: endIconMarginLeft ?? (children ? '0.2em' : undefined),
              marginRight: endIconMarginRight ?? (variant !== 'text' && children ? '-0.15em' : undefined),
              ...endIconProps?.style,
            }}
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
