import React from 'react';
import { PBox, PButton, PIcon, PText } from '../../../../src';
import { PTypography } from '../../../../src/PTypography';
import { useTheme } from '@mui/material';
import Color from 'color';

const Home = () => {
  return (
    <PBox>
      <PText size='1.5rem'>react-component</PText>
      <PIcon size='1.5rem'>help</PIcon>
      <PTypography fontSize={24}>react-component</PTypography>
      {/* Default */}
      <div>
        <PButton>test</PButton>
        <PButton color={'primary'}>test</PButton>
        <PButton color={{ xs: 'primary' }}>test</PButton>
        <PButton bgcolor='darkcyan'>test</PButton>
        <PButton color='red' bgcolor='darkcyan'>
          test
        </PButton>
      </div>
      {/* Contained */}
      <div>
        <PButton variant={'contained'}>test</PButton>
        <PButton variant={'contained'} color='rebeccapurple'>
          test
        </PButton>
        <PButton variant={'contained'} bgcolor='darkcyan'>
          test
        </PButton>
        <PButton variant={'contained'} color='red' bgcolor='darkcyan'>
          test
        </PButton>
      </div>
      {/* Outlined */}
      <div>
        <PButton variant={'outlined'}>test</PButton>
        <PButton variant={'outlined'} color='rebeccapurple'>
          test
        </PButton>
        <PButton variant={'outlined'} bgcolor='darkcyan'>
          test
        </PButton>
        <PButton variant={'outlined'} color='red' bgcolor='darkcyan'>
          test
        </PButton>
      </div>
      {/* Text */}
      <div>
        <PButton variant={'text'}>test</PButton>
        <PButton variant={'text'} color='rebeccapurple'>
          test
        </PButton>
        <PButton variant={'text'} bgcolor='darkcyan'>
          test
        </PButton>
        <PButton variant={'text'} color='red' bgcolor='darkcyan'>
          test
        </PButton>
      </div>
    </PBox>
  );
};

export default Home;
