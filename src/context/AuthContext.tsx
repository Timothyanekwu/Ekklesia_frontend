"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { api } from "@/lib/api";
import type {
  User,
  AuthState,
  LoginCredentials,
  SignupData,
  ApiResponse,
  AuthTokens,
  ForgotPasswordData,
  ResetPasswordData,
  VerifyEmailData,
} from "@/types/auth";

type AuthAction =
  | { type: "AUTH_START" }
  | {
      type: "AUTH_SUCCESS";
      payload: { user: User; accessToken: string; refreshToken: string };
    }
  | { type: "AUTH_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "SET_USER"; payload: User }
  | { type: "CLEAR_ERROR" };

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, isLoading: true, error: null };
    case "AUTH_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case "AUTH_FAILURE":
      return {
        ...state,
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    case "LOGOUT":
      return { ...initialState, isLoading: false };
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    default:
      return state;
  }
}

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  forgotPassword: (data: ForgotPasswordData) => Promise<void>;
  resetPassword: (data: ResetPasswordData) => Promise<void>;
  verifyEmail: (data: VerifyEmailData) => Promise<void>;
  sendEmailVerification: () => Promise<void>;
  clearError: () => void;
  changePassword: (data: any) => Promise<void>;
  deleteAccount: (userId: string) => Promise<void>;
  refreshUser: () => Promise<void>; // Refresh user profile after updates like church creation
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const saveTokens = (tokens: AuthTokens) => {
    localStorage.setItem("accessToken", tokens.accessToken);
    localStorage.setItem("refreshToken", tokens.refreshToken);
  };

  const clearTokens = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await api.get<ApiResponse<User>>("/api/auth/me");
      console.log("[AuthContext] /api/auth/me response:", response);
      if (response.success && response.data) {
        console.log("[AuthContext] User data:", response.data);
        console.log("[AuthContext] User.church:", response.data.church);
        dispatch({ type: "SET_USER", payload: response.data });
      }
    } catch {
      dispatch({ type: "AUTH_FAILURE", payload: "" });
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      fetchCurrentUser();
    } else {
      dispatch({ type: "AUTH_FAILURE", payload: "" });
    }
  }, [fetchCurrentUser]);

  const login = async (credentials: LoginCredentials) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await api.post<
        ApiResponse<{ user: User; accessToken: string; refreshToken: string }>
      >("/api/auth/login", credentials, { skipAuth: true });
      if (response.success && response.data) {
        saveTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        // Fetch complete user profile to ensure all fields (including church) are populated
        // The login response may not include populated relations
        await fetchCurrentUser();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch({ type: "AUTH_FAILURE", payload: (error as Error).message });
      throw error;
    }
  };

  const signup = async (data: SignupData) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await api.post<
        ApiResponse<{ user: User; accessToken: string; refreshToken: string }>
      >("/api/auth/register", data, { skipAuth: true });
      if (response.success && response.data) {
        saveTokens({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
        });
        dispatch({ type: "AUTH_SUCCESS", payload: response.data });
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch({ type: "AUTH_FAILURE", payload: (error as Error).message });
      throw error;
    }
  };

  const logout = () => {
    clearTokens();
    dispatch({ type: "LOGOUT" });
  };

  const forgotPassword = async (data: ForgotPasswordData) => {
    await api.post<ApiResponse>("/api/auth/forgot-password", data, {
      skipAuth: true,
    });
  };

  const resetPassword = async (data: ResetPasswordData) => {
    await api.post<ApiResponse>("/api/auth/reset-password", data, {
      skipAuth: true,
    });
  };

  const verifyEmail = async (data: VerifyEmailData) => {
    const response = await api.post<ApiResponse<User>>(
      "/api/auth/verify-email",
      data,
    );
    if (response.success && response.data) {
      dispatch({ type: "SET_USER", payload: response.data });
    }
  };

  const sendEmailVerification = async () => {
    await api.post<ApiResponse>("/api/auth/send-email-verification");
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const changePassword = async (data: any) => {
    await api.post<ApiResponse>("/api/auth/change-password", data);
  };

  const deleteAccount = async (userId: string) => {
    await api.delete<ApiResponse>(`/api/auth/delete/${userId}`);
    logout();
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword,
        verifyEmail,
        sendEmailVerification,
        clearError,
        changePassword,
        deleteAccount,
        refreshUser: fetchCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
