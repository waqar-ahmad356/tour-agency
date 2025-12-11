import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { refreshSuccess, logout } from '@/store/authSlice';
import { refreshToken } from '@/services/authService';

const useTokenRefresh = () => {
  const dispatch = useDispatch();

  const refresh = useCallback(async () => {
    try {
      const response = await refreshToken();
      dispatch(refreshSuccess(response));
      return response.accessToken;
    } catch (error) {
      dispatch(logout());
      throw error;
    }
  }, [dispatch]);

  return { refresh };
};

export { useTokenRefresh };
export default useTokenRefresh;