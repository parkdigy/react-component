import React, { useMemo } from 'react';
import { type PTypographyProps, type PTypographyProps as Props } from './PTypography.types';
import { Typography } from '@mui/material';
import PBaseComponent from '../PBaseComponent';

export const PTypography = ({ size: initSize, fontSize, center, line, ...initProps }: Props) => {
  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const props = useMemo(() => {
    const newProps: PTypographyProps = {
      ...initProps,
    };

    const size = initSize ?? fontSize;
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

    return newProps;
  }, [center, fontSize, initProps, initSize, line]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return <PBaseComponent baseComponent={Typography} {...props} />;
};

export default PTypography;
