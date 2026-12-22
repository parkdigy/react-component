/********************************************************************************************************************
 * 숫자에 천단위 , 를 추가하여 표시하는 텍스트 컴포넌트
 * ******************************************************************************************************************/

import React, { useMemo } from 'react';
import { type PNumberTextProps as Props } from './PNumberText.types';
import { styled } from '@mui/material';
import classNames from 'classnames';
import { formatNumber } from '@pdg/formatting';
import { PText } from '../PText';

const PNumberText = ({
  className,
  children,
  value: initValue,
  decimalOpacity,
  prefix,
  prefixOpacity,
  suffix,
  suffixOpacity,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const value = children ?? initValue;

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const { integerValue, decimalValue } = useMemo(() => {
    const formattedValue = value != null ? formatNumber(value).split('.') : null;
    const integerValue = formattedValue ? formattedValue[0] : undefined;
    const decimalValue = formattedValue && formattedValue.length > 1 ? formattedValue[1] : undefined;

    return { integerValue, decimalValue };
  }, [value]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return integerValue != undefined ? (
    <PText className={classNames('PNumberText', className)} {...props}>
      {prefix != null && (
        <StyledPrefix className='PNumberText-Prefix' sx={{ opacity: prefixOpacity ?? 0.6 }}>
          {prefix}
        </StyledPrefix>
      )}
      <span className='PNumberText-Integer'>{integerValue === '' ? '0' : integerValue}</span>
      {decimalValue != null && (
        <StyledValue className='PNumberText-Decimal' sx={{ opacity: decimalOpacity ?? 1 }}>
          .{decimalValue}
        </StyledValue>
      )}
      {suffix != null && (
        <StyledSuffix className='PNumberText-Suffix' sx={{ opacity: suffixOpacity ?? 0.6 }}>
          {suffix}
        </StyledSuffix>
      )}
    </PText>
  ) : null;
};

export default PNumberText;

/********************************************************************************************************************
 * Styled
 * ******************************************************************************************************************/

const StyledPrefix = styled('span')`
  margin-right: 2px;
`;

const StyledValue = styled('span')``;

const StyledSuffix = styled('span')`
  margin-left: 2px;
`;
