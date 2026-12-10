import React from 'react';
import { type PBoxProps as Props } from './PBox.types';
import { Box } from '@mui/material';
import PBaseComponent from '../PBaseComponent';

export const PBox = (props: Props) => {
  return <PBaseComponent baseComponent={Box} {...props} />;
};

export default PBox;
