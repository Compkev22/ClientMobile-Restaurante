import { useState } from 'react';
import authClient from '../../../shared/api/authClient.js';
import { getMyProfile, updateMyProfile, deleteMyProfile } from '../../../shared/api/service.js';

export default function useProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getMyProfile();
      return data.user;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al obtener el perfil';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (id, updates) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await updateMyProfile(id, updates);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al actualizar el perfil';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('CurrentPassword', currentPassword);
      formData.append('NewPassword', newPassword);

      const { data } = await authClient.post('/change-password', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al cambiar la contraseña';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async (password) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new URLSearchParams();
      formData.append('Password', password);

      const { data } = await authClient.post('/delete-account', formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      await deleteMyProfile();

      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al eliminar la cuenta';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, fetchProfile, updateProfile, changePassword, deleteAccount };
}
