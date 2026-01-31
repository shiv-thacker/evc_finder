import { Dimensions, FlatList, StyleSheet, View } from "react-native";
import React, {
  useEffect,
  useRef,
  useContext,
  useState,
  useCallback,
} from "react";
import PlaceItem from "./PlaceItem";
import { SelectedMarkerContext } from "../../../Context/SelectedMarkerContext";
import { db } from "../../../Utils/FirebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useUser } from "@clerk/clerk-expo";
import { useFocusEffect } from "@react-navigation/native";

const PlaceListView = ({ placeList }) => {
  useFocusEffect(
    useCallback(() => {
      getFav();
    }, [])
  );

  const { user } = useUser();
  const [favList, setFavList] = useState([]);

  useEffect(() => {
    user && getFav();
  }, [user]);

  const getFav = async () => {
    setFavList([]);
    try {
      const q = query(
        collection(db, "ev-fav-place"),
        where("email", "==", user?.primaryEmailAddress?.emailAddress)
      );

      const querySnapshot = await getDocs(q);
      const favs = [];
      querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
        favs.push(doc.data());
      });
      setFavList(favs);
    } catch (error) {
      console.error("Error fetching favorites:", error);
    }
  };

  const isFav = (place) => {
    const result = favList.find((item) => item?.place?.id === place.id);
    return result ? true : false;
  };

  const flatListRef = useRef(null);
  const { selectedMarker } = useContext(SelectedMarkerContext);

  useEffect(() => {
    selectedMarker !== undefined && scrollToIndex(selectedMarker);
  }, [selectedMarker]);

  const scrollToIndex = (index) => {
    if (flatListRef.current && placeList?.length > index) {
      flatListRef.current?.scrollToIndex({ animated: true, index });
    }
  };

  const getItemLayout = (_, index) => ({
    length: Dimensions.get("window").width,
    offset: Dimensions.get("window").width * index,
    index,
  });

  return (
    <View>
      <FlatList
        data={placeList}
        horizontal={true}
        pagingEnabled
        getItemLayout={getItemLayout}
        ref={flatListRef}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => item?.id || index.toString()}
        renderItem={({ item, index }) => (
          <View key={index}>
            <PlaceItem
              place={item}
              isFav={isFav(item)}
              markedFav={() => getFav()}
            />
          </View>
        )}
      />
    </View>
  );
};

export default PlaceListView;

const styles = StyleSheet.create({});
