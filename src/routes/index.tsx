/**
 * React Router configuration
 */

import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Home } from '@/pages/Home';
import { GamePlay } from '@/pages/GamePlay';
import { Results } from '@/pages/Results';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'game/:gameId',
        element: <GamePlay />,
      },
      {
        path: 'results',
        element: <Results />,
      },
    ],
  },
]);

