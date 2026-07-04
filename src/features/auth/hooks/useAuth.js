import { useState } from 'react';
import authClient from '../../../shared/api/authClient.js';
import { useAuthStore } from '../../../shared/store/authStore.js';

export default function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const loginStore = useAuthStore((s) => s.login);
  const logoutStore = useAuthStore((s) => s.logout);

  const handleLogin = async ({ emailOrUsername, password }) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('EmailOrUsername', emailOrUsername);
      formData.append('Password', password);

      const { data } = await authClient.post('/login-client', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      loginStore(data.Token, data.UserDetails, data.ExpiresAt);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al iniciar sesión';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('UserName', form.name);
      formData.append('UserSurname', form.surname);
      formData.append('Username', form.username);
      formData.append('Email', form.email);
      formData.append('Password', form.password);
      formData.append('Phone', form.phone);
      if (form.profilePicture) {
        formData.append('ProfilePicture', {
          uri: form.profilePicture,
          type: 'image/jpeg',
          name: 'profile.jpg',
        });
      }

      const { data } = await authClient.post('/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al registrarse';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async (email, token) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('Email', email);
      formData.append('Token', token);

      const { data } = await authClient.post('/verify-email', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al verificar el correo';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (email) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('Email', email);

      const { data } = await authClient.post('/forgot-password', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al enviar el correo';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async (email) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('Email', email);

      const { data } = await authClient.post('/resend-verification', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al reenviar el correo';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (token, newPassword) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('Token', token);
      formData.append('NewPassword', newPassword);

      const { data } = await authClient.post('/reset-password', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al restablecer la contraseña';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    SecureStore.deleteItemAsync('refresh_token');
    logoutStore();
  };

  return {
    handleLogin,
    handleRegister,
    handleVerifyEmail,
    handleForgotPassword,
    handleResendVerification,
    handleResetPassword,
    logout,
    loading,
    error,
  };
}
