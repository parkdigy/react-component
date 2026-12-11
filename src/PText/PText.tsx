import React from 'react';
import { type PTextProps as Props } from './PText.types';
import classNames from 'classnames';
import { PHelper, type PHelperProps } from '../PHelper';
import { PTypography } from '../PTypography';

export const PText = ({ className, size, fontSize, color, helper, children, ...props }: Props) => {
  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (() => {
    const content = (
      <PTypography size={size} fontSize={fontSize} color={color} className={classNames('PText', className)} {...props}>
        {children}
      </PTypography>
    );

    if (!helper) return content;

    if (typeof helper === 'object' && Object.keys(helper).includes('text')) {
      return (
        <PHelper size={size ?? fontSize} color={color} {...(helper as PHelperProps)}>
          {content}
        </PHelper>
      );
    } else {
      return <PHelper text={helper as any}>{content}</PHelper>;
    }
  })();
};

export default PText;
