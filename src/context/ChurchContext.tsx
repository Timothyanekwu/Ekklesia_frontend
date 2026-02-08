"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { api } from "@/lib/api";
import { useAuth } from "./AuthContext";

// Define types locally or import if available in types/church.ts (assuming not created yet)
export interface Branch {
  _id: string; // MongoDB ID
  name: string;
  address: string;
  contact: string;
  isHQ: boolean;
  church: string;
  membersCount?: number; // Optional purely for UI if backend sends it
  createdBy: string;
  createdAt: string;
}

export interface Address {
  country: string;
  state: string;
  city?: string;
  street?: string;
  postalCode?: string;
}

export interface Contact {
  email?: string;
  phone?: string;
}

export interface Settings {
  timezone?: string;
  currency?: string;
  language?: string;
}

export interface Church {
  _id: string;
  name: string;
  website?: string;
  foundedYear?: number;
  logoUrl?: string;
  address: Address;
  contact: Contact;
  createdBy: string;
  settings?: Settings;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateChurchData {
  name: string;
  website?: string;
  foundedYear?: number;
  logoUrl?: string;
  contact: Contact;
  address: Address;
  settings?: Settings;
}

interface ChurchState {
  church: Church | null;
  branches: Branch[];
  isLoading: boolean;
  error: string | null;
}

interface ChurchContextType extends ChurchState {
  refreshChurch: () => Promise<void>;
  createBranch: (data: Partial<Branch>) => Promise<void>;
  createHQ: (data: Partial<Branch>) => Promise<void>;
  createChurch: (data: CreateChurchData) => Promise<void>;
  checkRegistrationStatus: () => Promise<string>;
  validateChurchName: (name: string) => Promise<boolean>;
  verifyChurchEmail: (token: string) => Promise<void>;
  resendChurchEmailVerification: () => Promise<void>;
  verifyChurchPhone: (otp: string) => Promise<void>;
  resendChurchPhoneOTP: () => Promise<void>;
}

const ChurchContext = createContext<ChurchContextType | undefined>(undefined);

export function ChurchProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [state, setState] = useState<ChurchState>({
    church: null,
    branches: [],
    isLoading: true,
    error: null,
  });

  const fetchChurchData = useCallback(async () => {
    if (!user?.church) {
      setState((prev) => ({ ...prev, isLoading: false }));
      return;
    }

    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      // 1. Fetch Church Details
      // We need the church ID. If user has 'church' populated it's an object, if not it's an ID string.
      // authContext type says User has church: string | Church;
      const churchId =
        typeof user.church === "string"
          ? user.church
          : (user.church as Church)._id;

      const [churchRes, branchesRes] = await Promise.all([
        api.get<{ success: boolean; data: Church }>(`/api/church/${churchId}`),
        api.get<{ success: boolean; data: Branch[] }>(
          `/api/church/${churchId}/branches`,
        ),
      ]);

      if (churchRes.success && branchesRes.success) {
        setState({
          church: churchRes.data,
          branches: branchesRes.data,
          isLoading: false,
          error: null,
        });
      }
    } catch (err) {
      console.error("Failed to load church data", err);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to load church data",
      }));
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated && user?.church) {
      fetchChurchData();
    } else {
      setState({ church: null, branches: [], isLoading: false, error: null });
    }
  }, [isAuthenticated, user, fetchChurchData]);

  const createBranch = async (branchData: Partial<Branch>) => {
    if (!state.church?._id) return;
    try {
      await api.post(`/api/church/${state.church._id}/branches`, branchData);
      await fetchChurchData(); // Refresh list
    } catch (error) {
      throw error;
    }
  };

  const createHQ = async (branchData: Partial<Branch>) => {
    if (!state.church?._id) return;
    try {
      await api.post(`/api/church/${state.church._id}/branches/hq`, branchData);
      await fetchChurchData();
    } catch (error) {
      throw error;
    }
  };

  const createChurch = async (data: CreateChurchData) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const response = await api.post<{ success: boolean; data: Church }>(
        "/api/church/register",
        {
          church: {
            name: data.name,
            website: data.website,
            foundedYear: data.foundedYear,
            logoUrl: data.logoUrl,
          },
          contact: data.contact,
          address: data.address,
          settings: data.settings,
        },
      );
      if (response.success && response.data) {
        setState((prev) => ({
          ...prev,
          church: response.data,
          isLoading: false,
        }));
        // Note: Caller typically needs to refresh user profile to see the linked church
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: (error as Error).message,
      }));
      throw error;
    }
  };

  const checkRegistrationStatus = async (): Promise<string> => {
    // Logic to check status
    // Endpoint: GET /api/church/registration/status
    try {
      const res = await api.get<{ success: boolean; status: string }>(
        "/api/church/registration/status",
      );
      return res.status;
    } catch (error) {
      throw error;
    }
  };

  const validateChurchName = async (name: string): Promise<boolean> => {
    try {
      const res = await api.post<{ success: boolean; message: string }>(
        "/api/church/validate",
        { name },
      );
      // Backend returns success: true if name is available, success: false if taken
      return res.success;
    } catch (error) {
      console.error("Validate church name error:", error);
      throw error;
    }
  };

  const verifyChurchEmail = async (token: string) => {
    await api.post("/api/church/verify-email/confirm", { token });
  };

  const resendChurchEmailVerification = async () => {
    await api.post("/api/church/verify-email/send");
  };

  const verifyChurchPhone = async (otp: string) => {
    await api.post("/api/church/verify-phone/confirm", { otp });
  };

  const resendChurchPhoneOTP = async () => {
    await api.post("/api/church/verify-phone/send");
  };

  return (
    <ChurchContext.Provider
      value={{
        ...state,
        refreshChurch: fetchChurchData,
        createBranch,
        createHQ,
        createChurch,
        checkRegistrationStatus,
        validateChurchName,
        verifyChurchEmail,
        resendChurchEmailVerification,
        verifyChurchPhone,
        resendChurchPhoneOTP,
      }}
    >
      {children}
    </ChurchContext.Provider>
  );
}

export function useChurch() {
  const context = useContext(ChurchContext);
  if (context === undefined) {
    throw new Error("useChurch must be used within a ChurchProvider");
  }
  return context;
}
