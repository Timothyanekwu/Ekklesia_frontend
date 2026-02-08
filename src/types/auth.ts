export interface User {
  id: string; // or _id, keeping id for now if frontend uses it
  _id: string; // MongoDB ID
  username: string; // or name
  name: string; // Added to match likely backend usage
  email: string;
  phoneNumber: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  role: string | { _id: string; name: string; permissions: any[] }; // string ID or populated object
  church?: string | { _id: string; name: string };
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export type AuthAction =
  | { type: "AUTH_SUCCESS"; payload: LoginResponse }
  | { type: "AUTH_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "SET_USER"; payload: User }
  | { type: "CLEAR_ERROR" };

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  newPassword: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface VerifyEmailData {
  token: string;
}

export interface VerifyOtpData {
  phoneNumber: string;
  otp: string;
}

export interface AuthResponseData {
  user: User;
  accessToken: string;
  refreshToken: string;
}
