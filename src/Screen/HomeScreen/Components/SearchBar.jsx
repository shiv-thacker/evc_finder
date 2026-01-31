import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import GlobalApi from "../../../Utils/GlobalApi";

const SearchBar = ({ searchedLocation }) => {
  return (
    <View>
      <GooglePlacesAutocomplete
        placeholder="Search EV Charging Station"
        enablePoweredByContainer={false}
        fetchDetails={true}
        onPress={(data, details = null) => {
          console.log("data ----->", data, "details----->", details);
          searchedLocation(details?.geometry?.location);
        }}
        query={{
          key: GlobalApi.API_KEY,
          language: "en",
        }}
        styles={{
          textInput: {
            borderRadius: 10,
            fontSize: 16,
          },
        }}
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({});
