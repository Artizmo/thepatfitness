import { StyleSheet, Text, View } from "react-native";
import PageHeader from "@/components/page-header";
import PageFooter from "@/components/page-footer";

const path = require("@/assets/images/meals2.png");

export default function MealPage() {
  return (
    <>
      <PageHeader image={path}>
        <Text>some text inside the header</Text>
      </PageHeader>
      <Text>Meal Page</Text>
      <PageFooter />
    </>
  );
}