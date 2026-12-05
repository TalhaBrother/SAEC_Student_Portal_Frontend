
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,

      // Session-only warning (not persisted)
      licenseWarning: null,

      login: (data) =>
        set({
          accessToken: data.access,
          refreshToken: data.refresh,
          user: data.user,
          licenseWarning: data.license?.show_expiry_warning
            ? data.license
            : null,
        }),

      dismissLicenseWarning: () =>
        set({ licenseWarning: null }),

      logout: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          licenseWarning: null,
        }),
    }),
    {
      name: "auth-storage",

      // Only save authentication data, not the warning.
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);

export default useAuthStore;
