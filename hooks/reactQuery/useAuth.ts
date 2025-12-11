import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { loginUser, signupUser, LoginCredentials, SignupCredentials } from '@/services/authService';
import { loginStart, loginSuccess, loginFailure } from '@/store/authSlice';

export const useLogin = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginUser(credentials),
    onMutate: () => {
      dispatch(loginStart());
    },
    onSuccess: (data) => {
      dispatch(loginSuccess({ user: data.user, accessToken: data.accessToken }));
      toast.success('Login successful!');
      router.push('/');
    },
    onError: (error: any) => {
      dispatch(loginFailure());
      const errorMessage = error.response?.data?.error || 'Login failed';
      toast.error(errorMessage);
    },
  });
};

export const useSignup = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: (credentials: SignupCredentials) => signupUser(credentials),
    onMutate: () => {
      dispatch(loginStart());
    },
    onSuccess: (data) => {
      dispatch(loginSuccess({ user: data.user, accessToken: data.accessToken }));
      toast.success('Account created successfully!');
      router.push('/');
    },
    onError: (error: any) => {
      dispatch(loginFailure());
      const errorMessage = error.response?.data?.error || 'Signup failed';
      toast.error(errorMessage);
    },
  });
};