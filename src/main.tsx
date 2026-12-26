import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from 'react-router';
import { AuthProvider } from './auth';
import Header from './components/Header';
import RequireAuth from './components/RequireAuth';
import AuthPage from './pages/AuthPage';
import Browse from './pages/Browse';
import Home from './pages/Home';
import ItemDetail from './pages/ItemDetail';
import Lend from './pages/Lend';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';
import ReturnCheck from './pages/ReturnCheck';
import Track from './pages/Track';
import './styles.css';

function Root() {
  return (
    <div className="app">
      <Header />
      <Outlet />
      <ScrollRestoration />
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/browse', element: <Browse /> },
      { path: '/items/:id', element: <ItemDetail /> },
      { path: '/login', element: <AuthPage mode="login" /> },
      { path: '/signup', element: <AuthPage mode="signup" /> },
      {
        element: <RequireAuth />,
        children: [
          { path: '/track', element: <Track /> },
          { path: '/lend', element: <Lend /> },
          { path: '/lend/return', element: <ReturnCheck /> },
          { path: '/profile', element: <Profile /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
], {
  // On GitHub Pages the site lives at /Boro/, not at the top of the domain.
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
