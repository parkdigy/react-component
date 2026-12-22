import React, { useMemo } from 'react';
import { type PTypographyProps, type PTypographyProps as Props } from './PTypography.types';
import { Typography } from '@mui/material';
import PBaseComponent from '../PBaseComponent';
import { useBreakpointSxValue, useBreakpointValue } from '@pdg/react-mui';

export const PTypography = ({
  size: initSize,
  fontSize: initFontSize,
  center: initCenter,
  line: initLine,
  bold: initBold,
  ...initProps
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const size = useBreakpointSxValue(initSize ?? initFontSize);
  const { center, line, bold } = useBreakpointValue({ center: initCenter, line: initLine, bold: initBold });

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const props = useMemo(() => {
    const newProps: PTypographyProps = {
      ...initProps,
    };

    if (size) {
      switch (size) {
        case 'small':
          newProps.fontSize = '0.7rem';
          break;
        case 'medium':
          break;
        case 'large':
          newProps.fontSize = '1.2rem';
          break;
        default:
          newProps.fontSize = size;
          break;
      }
    }

    if (center) {
      newProps.textAlign = 'center';
    }

    if (newProps.display === undefined && line) {
      newProps.display = 'block';
    }

    if (bold) {
      newProps.fontWeight = 'bold';
    }

    return newProps;
  }, [bold, center, initProps, line, size]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return <PBaseComponent baseComponent={Typography} {...props} />;
};

export default PTypography;
