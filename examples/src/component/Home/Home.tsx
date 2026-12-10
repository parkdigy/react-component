import React from 'react';
import { PBox, PButton, PIcon, PNumberText } from '../../../../src';
import { Icon } from '@mui/material';
import { mergeSx } from '../../../../src';

const Home = () => {
  return (
    <PBox color='primary'>
      asdf
      <Icon sx={mergeSx([{ color: 'blue' }, { fontSize: 10, color: 'red' }, { fontSize: 30 }])}>add</Icon>
      <PIcon color='primary'>add</PIcon>
      <PButton>
        <PNumberText value='123' />
      </PButton>
    </PBox>
  );
};

export default Home;
