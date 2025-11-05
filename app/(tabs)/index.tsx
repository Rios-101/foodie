
import { GeneralHeader } from "@/components/general/GeneralHeader";
import { OfferCard } from "@/components/general/OfferCard";
import { offers } from "@/constant";
import { useLogout } from "@/hooks/auth/useLogout";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {

  const logout = useLogout();

  return (
    <SafeAreaView>
      <FlatList
        data={offers}
        className="px-5 "
        keyExtractor={ele => ele.id.toString()}
        renderItem={({ item }) => (
          <OfferCard
            id={item.id}
            title={item.title}
            image={item.image}
            color={item.color}
            price={item.id === 1 ? "$10.88" : undefined} // only first card has price
            onPress={logout}
          />
        )}
        ListHeaderComponent={
          <GeneralHeader location="Rijeka, Croatia" cartCount={4} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </SafeAreaView>
  );
}
