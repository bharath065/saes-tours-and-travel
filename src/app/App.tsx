import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { router } from './router';

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3800,
            style: {
              background: '#0B1319',
              color: '#F4F2EC',
              border: '1px solid rgba(230, 182, 79, 0.35)',
              fontSize: '13px',
            },
          }}
        />
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
