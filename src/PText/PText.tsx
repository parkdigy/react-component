import React, { useMemo } from 'react';
import { type PTextProps as Props } from './PText.types';
import classNames from 'classnames';
import { PHelper, type PHelperProps } from '../PHelper';
import { PTypography } from '../PTypography';
import { type SxProps, type Theme, useTheme } from '@mui/material';
import { type AllSystemCSSProperties } from '@mui/system';

export const PText = ({
  display = 'inline-block',
  line,
  center,
  className,
  color,
  size,
  helper,
  children,
  ...initProps
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const theme = useTheme();

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const props: Props = useMemo(() => {
    const newTextProps = {
      ...initProps,
      style: {
        ...initProps?.style,
      },
    };

    // newSxProps.color = color;
    if (size) {
      switch (size) {
        case 'inherit':
          newTextProps.style.fontSize = 'inherit';
          break;
        case 'small':
          newTextProps.style.fontSize = '0.75rem';
          break;
        case 'medium':
          break;
        case 'large':
          newTextProps.style.fontSize = '1.2rem';
          break;
        default:
          newTextProps.style.fontSize = size;
          break;
      }

      // switch (color) {
      //   case 'primary':
      //     newTextProps.style.color = theme.palette.primary.main;
      //     break;
      //   case 'secondary':
      //     newTextProps.style.color = theme.palette.secondary.main;
      //     break;
      //   case 'error':
      //     newTextProps.style.color = theme.palette.error.main;
      //     break;
      //   case 'warning':
      //     newTextProps.style.color = theme.palette.warning.main;
      //     break;
      //   case 'info':
      //     newTextProps.style.color = theme.palette.info.main;
      //     break;
      //   case 'success':
      //     newTextProps.style.color = theme.palette.success.main;
      //     break;
      //   default:
      //     newTextProps.style.color = color;
      // }
    }
    if (center) {
      newTextProps.textAlign = 'center';
    }
    return newTextProps;
  }, [center, initProps, size]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (() => {
    const content = (
      <PTypography display={line ? 'block' : display} className={classNames('PText', className)} {...props}>
        {children}
      </PTypography>
    );

    if (!helper) return content;

    if (typeof helper === 'object' && Object.keys(helper).includes('text')) {
      return (
        <PHelper size={size} {...(helper as PHelperProps)}>
          {content}
        </PHelper>
      );
    } else {
      return <PHelper text={helper as any}>{content}</PHelper>;
    }
  })();
};

export default PText;
