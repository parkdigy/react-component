/********************************************************************************************************************
 * 아이콘과 텍스트를 함께 표시하는 컴포넌트
 * ******************************************************************************************************************/

import React from 'react';
import { type PIconTextProps as Props } from './PIconText.types';
import { PIcon } from '../PIcon';
import classNames from 'classnames';
import { PText } from '../PText';
import { PFlexRowBox } from '../PFlexRowBox';

const PIconText = ({
  children,
  className,
  color,
  icon,
  size,
  iconMarginRight,
  iconProps: initIconProps,
  textProps,
  helper,
  ...props
}: Props) => {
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
            {...initIconProps}
            color={color}
            size={size}
            style={{
              marginRight: iconMarginRight,
              ...initIconProps?.style,
            }}
            className={classNames('PIconText-Icon', initIconProps?.className)}
          >
            {icon}
          </PIcon>
          {iconMarginRight === undefined && <span style={{ fontSize: '0.4rem' }}>&nbsp;</span>}
        </>
      )}
      <PText
        {...textProps}
        className={classNames('PIconText-Text', textProps?.className)}
        size={textProps?.size ?? size}
        color={textProps?.color ?? color}
        helper={helper}
      >
        {children}
      </PText>
    </PFlexRowBox>
  );
};

export default PIconText;
