import axios from "axios";
const BASE_URL = "https://places.googleapis.com/v1/places:searchNearby";

const API_KEY = "AIzaSyAwRWDxSmEf5IXHnjTGPon3rT7lnV0z98U"; // Replace with your new key from Google Cloud Console

const config = {
  headers: {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": API_KEY,
    "X-Goog-FieldMask": [
      "places.displayName",
      "places.formatted_address",
      "places.location",
      "places.evChargeOptions",
      "places.shortFormattedAddress",
      "places.photos",
      "places.id",
    ],
  },
};

const NewNearByPlace = (data) => {
  return axios.post(BASE_URL, data, config);
};

export default {
  NewNearByPlace,
  API_KEY,
};
