import React, { type CSSProperties, useMemo } from 'react';
import { type PHelperProps as Props } from './PHelper.types';
import PIcon from '../PIcon';
import { PFlexRowBox } from '../PFlexRowBox';
import classNames from 'classnames';
import { useBreakpointValue } from '@pdg/react-mui';

export const PHelper = ({
  className,
  style: initStyle,
  sx,
  text,
  icon = 'HelpOutline',
  position: initPosition,
  children,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const position = useBreakpointValue(initPosition);

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const existsChildren = children != null;

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const pdgIcon = useMemo(() => {
    if (!React.isValidElement(text) && !['string', 'number'].includes(typeof text)) return null;
    if (typeof text === 'string' && text === '') return null;

    const style: CSSProperties = {};
    if (existsChildren) {
      if (position === 'left') {
        style.marginRight = '0.1em';
      } else {
        style.marginLeft = '0.1em';
      }
    }

    return (
      <PIcon
        className={classNames('PHelper-Icon', className)}
        style={{ ...style, ...initStyle }}
        sx={sx}
        tooltip={text}
        {...props}
      >
        {icon}
      </PIcon>
    );
  }, [className, existsChildren, icon, initStyle, position, props, sx, text]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return !children ? (
    pdgIcon
  ) : pdgIcon ? (
    <PFlexRowBox inline center span className='PHelper'>
      {position === 'left' && pdgIcon}
      {children}
      {position !== 'left' && pdgIcon}
    </PFlexRowBox>
  ) : (
    <>{children}</>
  );
};

export default PHelper;
