import { create } from "zustand";
import axios from "axios";

//Define the store
export const useStore = create((set) => ({
  activities: [],
  fetchActivitiesFromStrava: async () => {
    try {
      const access_tokenObj = await axios.post(
        "https://www.strava.com/oauth/token",
        null,
        {
          params: {
            client_id: "182496",
            client_secret: "b46bdcd3e4c39b9af3b1d0565a3c634f4b17fe6f",
            refresh_token: "82f43b8d1cda4c72fd6325ecd341bd524776088f",
            grant_type: "refresh_token",
          },
        }
      );

      const response = await axios.get(
        "https://www.strava.com/api/v3/athlete/activities",
        {
          params: {
            access_token: access_tokenObj.data.access_token,
          },
        }
      );

      console.log(response);
      set({ activities: response.data });
    } catch (err) {
      console.error("Error getting data", err);
    }
  },
}));
