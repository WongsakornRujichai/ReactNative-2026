
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.container}>

        <Link href={"/page2" as any} style={styles.link}>
          <Text style={styles.linkText}>ไปหน้าที่ 2</Text>
        </Link>

        {/* เพิ่มปุ่ม Travel */}
        <Link href={"/travel" as any} style={styles.link}>
          <Text style={styles.linkText}>Travel</Text>
        </Link>

        
<Link href={"/resort" as any} style={styles.link}>
  <Text style={styles.linkText}>Resort</Text>
</Link>
        <Link href={"/resort" as any} style={styles.link}>
          <Text style={styles.linkText}>Resort</Text>
        </Link>

        {/* เพิ่มปุ่ม Health */}
        <Link href={"/health" as any} style={styles.link}>
          <Text style={styles.linkText}>Health</Text>
        </Link>

        <Text>Edit app/index.tsx to edit this screen. Wongsakorn</Text>

        <Link href={"/flexbox/ex01" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex01</Text>
        </Link>

        <Link href={"/flexbox/ex02" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex02</Text>
        </Link>

        <Link href={"/flexbox/ex03" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex03</Text>
        </Link>

        <Link href={"/flexbox/ex04" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex04</Text>
        </Link>

        <Link href={"/flexbox/ex05" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex05</Text>
        </Link>

        <Link href={"/flexbox/ex06" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex06</Text>
        </Link>

        <Link href={"/flexbox/ex07" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex07</Text>
        </Link>

        <Link href={"/flexbox/ex08" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex08</Text>
        </Link>

        <Link href={"/flexbox/ex09" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex09</Text>
        </Link>

        <Link href={"/flexbox/ex10" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex10</Text>
        </Link>

        <Link href={"/flexbox/ex11" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex11</Text>
        </Link>

        <Link href={"/flexbox/ex12" as any} style={styles.link}>
          <Text style={styles.linkText}>Ex12</Text>
        </Link>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  link: {
    margin: 10,
    padding: 10,
    backgroundColor: "#2196F3",
    borderRadius: 5,
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});
