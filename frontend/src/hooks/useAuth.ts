import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const { token, usuario, login, logout, isLoading, error } = useAuthStore();
  return { isAuthenticated: !!token, usuario, login, logout, isLoading, error };
}