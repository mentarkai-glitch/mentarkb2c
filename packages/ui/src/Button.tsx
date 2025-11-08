import React from 'react';
import { Pressable, Text } from 'react-native';

type ButtonProps = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
};

export function Button({ children, onPress, style }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[{ padding: 12, borderRadius: 10, backgroundColor: '#0f172a' }, style]}
    >
      <Text style={{ color: '#fff', textAlign: 'center' }}>{children}</Text>
    </Pressable>
  );
}

export default Button;
