declare module 'react-native' {
  import type { ComponentType, ReactNode } from 'react';

  type PressableProps = {
    onPress?: () => void;
    style?: any;
    children?: ReactNode;
  };

  type TextProps = {
    style?: any;
    children?: ReactNode;
  };

  export const Pressable: ComponentType<PressableProps>;
  export const Text: ComponentType<TextProps>;
}

