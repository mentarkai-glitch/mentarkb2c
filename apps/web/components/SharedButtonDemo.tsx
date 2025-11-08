'use client';

import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';

const Button = dynamic(() => import('@mentark/ui').then((m) => m.Button), {
  ssr: false,
});

type SharedButtonDemoProps = {
  children?: ReactNode;
};

export function SharedButtonDemo({ children }: SharedButtonDemoProps) {
  return (
    <Button
      onPress={() => alert('Shared UI button tapped')}
      style={{ marginTop: 16 }}
    >
      {children ?? 'Use Shared UI'}
    </Button>
  );
}

export default SharedButtonDemo;

