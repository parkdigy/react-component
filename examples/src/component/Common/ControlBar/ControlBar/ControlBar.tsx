import { styled } from '@mui/material';
import React from 'react';
import { ControlBarProps as Props } from './ControlBar.types';
import { PBox } from '../../../../../../src';

export const ControlBar = (props: Props) => {
  return <Container {...props} />;
};

export default ControlBar;

/********************************************************************************************************************
 * Styled Component
 * ******************************************************************************************************************/

const Container = styled(PBox)`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
  padding: 5px 10px;
  border: 1px solid #efefef;
  border-radius: 5px;
`;
