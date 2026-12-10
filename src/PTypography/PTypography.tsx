import React from 'react';
import { type PTypographyProps as Props } from './PTypography.types';
import { Typography } from '@mui/material';
import PBaseComponent from '../PBaseComponent';

export const PTypography = (props: Props) => {
  return <PBaseComponent baseComponent={Typography} {...props} />;
};

export default PTypography;
