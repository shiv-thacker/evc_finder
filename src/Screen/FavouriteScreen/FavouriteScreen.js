import { View, Text, ActivityIndicator, FlatList, Alert, Platform } from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import Colors from "../../Utils/Colors";
import { db } from "../../Utils/FirebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useUser } from "@clerk/clerk-expo";
import PlaceItem from "../HomeScreen/Components/PlaceItem";
import { useFocusEffect } from "@react-navigation/native";

export default function FavouriteScreen() {
  const [favList, setFavList] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getFav();
    }, [])
  );

  useEffect(() => {
    user && getFav();
  }, [user]);

  const getFav = async () => {
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.WHITE }}>
      <Text style={{ padding: 10, fontFamily: "outfit-medium", fontSize: 30 }}>
        My Favourite <Text style={{ color: Colors.PRIMARY }}>Place</Text>
      </Text>
      {loading ? (
        <View
          style={{
            display: "flex",
            height: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size={"large"} color={Colors.PRIMARY} />
          <Text style={{ fontFamily: "outfit", marginTop: 5 }}>Loading...</Text>
        </View>
      ) : (
        <FlatList
          data={favList}
          onRefresh={() => getFav()}
          refreshing={loading}
          contentContainerStyle={{ paddingBottom: 200 }}
          keyExtractor={(item, index) => item?.place?.id || index.toString()}
          renderItem={({ item }) => (
            <PlaceItem
              place={item.place}
              isFav={true}
              markedFav={() => getFav()}
            />
          )}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 50 }}>
              <Text style={{ fontFamily: "outfit", color: Colors.GRAY }}>
                No favorites yet
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
