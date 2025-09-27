import { StyleSheet, Text } from "react-native";
import { Link } from "expo-router";
import PageHeader from "@/components/page-header";
import PageFooter from "@/components/page-footer";

export default function ActivityPage() {
  return (
    <>
      <PageHeader />
      <Text>Activity Page</Text>
      <Link href="/main">Main</Link>
      <PageFooter />
    </>
  );
}