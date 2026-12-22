import { ControlItemIconProps, ControlItemTextProps } from '../../ControlItems';
import { TooltipProps } from '@mui/material';

export interface ControlBarRowHelperProps {
  text: ControlItemTextProps['value'];
  position: 'left' | 'right' | undefined;
  opacity: number | undefined;
  tooltipPlacement: TooltipProps['placement'];
  icon: ControlItemIconProps['value'];
  onChangeText: (value: ControlItemTextProps['value']) => void;
  onChangePosition: (value: 'left' | 'right' | undefined) => void;
  onChangeOpacity: (value: number | undefined) => void;
  onChangeTooltipPlacement: (value: TooltipProps['placement']) => void;
  onChangeIcon: (value: ControlItemIconProps['value']) => void;
}
