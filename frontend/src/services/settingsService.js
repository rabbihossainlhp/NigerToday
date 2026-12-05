import { apiRequest } from "./apiClient";

export const settingsService = {
  get() {
    return apiRequest("/settings");
  },

  updateReminders(reminders) {
    return apiRequest("/settings", {
      method: "PATCH",
      body: { reminders },
    });
  },
};
