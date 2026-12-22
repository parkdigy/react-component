/********************************************************************************************************************
 * 아이콘과 텍스트를 함께 표시하는 컴포넌트
 * ******************************************************************************************************************/

import React from 'react';
import { type PIconTextProps as Props } from './PIconText.types';
import { PIcon, type PIconProps } from '../PIcon';
import classNames from 'classnames';
import { PText, type PTextProps } from '../PText';
import { PFlexRowBox } from '../PFlexRowBox';
import { mergeSx } from '@pdg/react-mui';

const PIconText = ({
  children,
  className,
  color,
  icon,
  size,
  iconMarginRight,
  iconProps: initIconProps,
  textProps: initTextProps,
  helper,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const { className: iconClassName, sx: iconSx, ...iconProps } = initIconProps ?? ({} as PIconProps);
  const {
    className: textClassName,
    size: textSize,
    color: textColor,
    ...textProps
  } = initTextProps ?? ({} as PTextProps);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <PFlexRowBox
      inline
      center
      span
      className={classNames('PIconText', className)}
      fontSize={size === 'inherit' ? 'inherit' : size === 'small' ? '0.75rem' : size === 'large' ? '1.2rem' : size}
      {...props}
    >
      {icon && (
        <>
          <PIcon
            className={classNames('PIconText-Icon', iconClassName)}
            color={color}
            size={size}
            sx={mergeSx(
              {
                marginRight: iconMarginRight,
              },
              iconSx
            )}
            {...iconProps}
          >
            {icon}
          </PIcon>
          {iconMarginRight === undefined && <span style={{ fontSize: '0.4rem' }}>&nbsp;</span>}
        </>
      )}
      <PText
        className={classNames('PIconText-Text', textClassName)}
        size={textSize ?? size}
        color={textColor ?? color}
        helper={helper}
        {...textProps}
      >
        {children}
      </PText>
    </PFlexRowBox>
  );
};

export default PIconText;
