/**
 * Root App component
 */

import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { useEffect } from 'react';
import { useUserStore } from './stores/userStore';

function App() {
  const loadProfile = useUserStore((state) => state.loadProfile);

  useEffect(() => {
    // Load user profile on app start
    loadProfile();
  }, [loadProfile]);

  return <RouterProvider router={router} />;
}

export default App;

