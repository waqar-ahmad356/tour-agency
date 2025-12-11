import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess, logout } from '@/store/authSlice';
import { useTokenRefresh } from './useTokenRefresh';

export const useAuthPersistence = () => {
  const dispatch = useDispatch();
  const { refresh } = useTokenRefresh();

  useEffect(() => {
    const checkAuthPersistence = async () => {
      try {
        const savedAuth = localStorage.getItem('auth');
        if (savedAuth) {
          const authData = JSON.parse(savedAuth);
          if (authData.isAuthenticated && authData.user) {
            try {
              // Attempt to refresh token to validate session
              await refresh();
            } catch (error) {
              // If refresh fails, clear auth state
              dispatch(logout());
            }
          }
        }
      } catch (error) {
        console.error('Error loading persisted auth:', error);
        localStorage.removeItem('auth');
        dispatch(logout());
      }
    };

    checkAuthPersistence();
  }, [dispatch]);
};