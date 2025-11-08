import React from 'react';
import dynamic from 'next/dynamic';

const Button = dynamic(() => import('@mentark/ui').then((m) => m.Button), { ssr: false });

export default function Home() {
  return (
    <div style={{ padding: 20, background: '#0b1020', minHeight: '100vh', color: '#fff' }}>
      <h1>Mentark B2C — Web (Preview)</h1>
      <Button onPress={() => alert('This is a shared Button from @mentark/ui')}>Try Button</Button>
    </div>
  );
}
