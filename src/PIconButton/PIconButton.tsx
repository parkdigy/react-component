import React, { useMemo } from 'react';
import { type PIconButtonProps as Props } from './PIconButton.types';
import { IconButton, Tooltip } from '@mui/material';
import PIcon from '../PIcon';
import classNames from 'classnames';
import { PBaseComponent } from '../PBaseComponent';

export const PIconButton = ({
  children,
  className,
  size,
  iconSize,
  iconProps,
  tooltip,
  tooltipPlacement = 'top',
  tooltipProps,
  ...props
}: Props) => {
  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  const content = useMemo(
    () => (
      <PBaseComponent
        baseComponent={IconButton}
        className={classNames('PIconButton', className)}
        size={size}
        {...props}
      >
        <PIcon {...iconProps} size={iconSize ?? size} className={classNames('PIconButton-Icon', iconProps?.className)}>
          {children}
        </PIcon>
      </PBaseComponent>
    ),
    [children, className, iconProps, iconSize, props, size]
  );

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return tooltip ? (
    <Tooltip title={tooltip} placement={tooltipPlacement} arrow {...tooltipProps}>
      {content}
    </Tooltip>
  ) : (
    content
  );
};

export default PIconButton;
