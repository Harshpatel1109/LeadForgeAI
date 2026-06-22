// Global Axios or Fetch wrapper placeholder for future API integrations.
// Replace mock calls with active server calls by changing the base configuration.

export const api = {
  get: async <T>(url: string): Promise<T> => {
    // TODO: Connect with actual Express Backend endpoint once deployed
    console.log(`[API GET] Requesting: ${url}`);
    return new Promise((resolve) => setTimeout(resolve, 300));
  },

  post: async <T>(url: string, data: any): Promise<T> => {
    // TODO: Integrate Gemini pipelines / DB storage nodes here
    console.log(`[API POST] Requesting: ${url}`, data);
    return new Promise((resolve) => setTimeout(resolve, 400));
  }
};
