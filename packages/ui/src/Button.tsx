import React from 'react';
import { Pressable, Text } from 'react-native';
import { colors } from '@mentark/config';

type ButtonProps = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
};

export function Button({ children, onPress, style }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          padding: 12,
          borderRadius: 10,
          backgroundColor: colors.surface,
        },
        style,
      ]}
    >
      <Text style={{ color: colors.foreground, textAlign: 'center' }}>{children}</Text>
    </Pressable>
  );
}

export default Button;
