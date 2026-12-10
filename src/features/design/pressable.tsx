import { useState, type ComponentProps } from 'react';
import { Pressable as NativePressable } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(NativePressable);

export function Pressable({
  style, onPressIn, onPressOut, onHoverIn, onHoverOut, disabled, ...props
}: ComponentProps<typeof NativePressable>) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();
  const active = pressed && !disabled;

  return <AnimatedPressable {...props} disabled={disabled}
    onPressIn={event => {
      setPressed(true);
      onPressIn?.(event);
    }}
    onPressOut={event => {
      setPressed(false);
      onPressOut?.(event);
    }}
    onHoverIn={event => {
      setHovered(true);
      onHoverIn?.(event);
    }}
    onHoverOut={event => {
      setHovered(false);
      onHoverOut?.(event);
    }}
    style={[
      typeof style === 'function' ? style({ pressed: active, hovered: hovered && !disabled }) : style,
      reducedMotion ? active && { opacity: 0.8 } : {
        transform: [{ scale: active ? 0.98 : 1 }],
        transitionProperty: 'transform',
        transitionDuration: 110,
        transitionTimingFunction: 'ease-out',
      },
    ]} />;
}
