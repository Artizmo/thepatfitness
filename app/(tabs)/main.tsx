import { ScrollView, StyleSheet, Text, View } from "react-native";
import PageHeader from "@/components/page-header";
import PageFooter from "@/components/page-footer";
import Logo from "@/components/dashboard/logo";
import { UserDashboard } from "@/components/dashboard";

// function PageBanner({ banner }: { banner: string }) {
//   return (
//     <View style={{ height: 47, marginBottom: 10, display: "flex", flexDirection: "row" }}>
//       <Image source={require('@/assets/images/banner.png')} style={{ position: "absolute", height: 47, width: 420 }} />
//       <Text style={{ marginLeft: 10, fontFamily: "FuturaLT-Bold", fontSize: 18, textTransform: "uppercase", textAlignVertical: "center" }}>{banner}</Text>
//     </View>
//   )
// }

const path = require("@/assets/images/meals2.png");

export default function MainPage() {
  const today = new Date().toLocaleDateString();

  return (
    <>
      <PageHeader image={path}>
        <Logo text="the pat fitness" />
        <UserDashboard />
      </PageHeader>
      <View style={{ flex: 1 }}>
        <ScrollView>
          {/* <PageBanner banner="what’s new..." /> */}
          <Text style={styles.h1}>Today - {today}</Text>
          <Text style={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris fringilla vulputate mi vitae placerat. Nam varius lacus vitae lorem pharetra placerat. Morbi sed mauris nibh. Vivamus dignissim imperdiet purus, at hendrerit lacus congue sit amet. Proin feugiat tellus ac mauris pellentesque varius. Quisque hendrerit mauris at velit dapibus, vitae porttitor leo malesuada. Nunc euismod laoreet gravida. Morbi sed ex ac ipsum mattis tempor vitae gravida turpis. Morbi eget pellentesque libero. Nam lacinia lobortis vestibulum. Duis metus quam, pellentesque quis blandit sed, interdum non dui. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Phasellus tristique vulputate urna, eget pretium mi finibus fringilla. Nam iaculis ornare placerat.Vivamus consectetur nisi vitae lacus rutrum aliquam. Suspendisse purus ante, accumsan at nisi sit amet, dapibus vestibulum turpis. Donec commodo sed ipsum commodo dignissim. Proin accumsan nibh eget accumsan sollicitudin. Nullam ac quam eget massa hendrerit tempor semper nec augue. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Maecenas vitae consequat purus.Vivamus eu commodo metus. Aliquam placerat ante quis euismod facilisis. Ut sodales sagittis magna, nec condimentum lacus ultricies nec. Phasellus ultrices molestie leo, a hendrerit mauris vulputate vel. Nulla hendrerit lacus vitae interdum faucibus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc mattis congue nibh, eget bibendum turpis laoreet a. Donec vulputate molestie orci, et posuere orci mollis sed. Quisque malesuada, sapien eu blandit porttitor, mauris nibh varius leo, eget semper nulla quam eget velit. Nam ac congue turpis. Cras dui mi, volutpat non purus et, tempus commodo elit. Donec consectetur, leo quis egestas pharetra, ipsum erat fringilla ipsum, vitae malesuada odio eros id ex. Sed felis est, euismod vel posuere id, aliquet nec orci. Sed congue nec mauris vel pharetra. Vivamus risus orci, feugiat eget est non, commodo malesuada velit. Etiam et efficitur dolor.Suspendisse lacinia malesuada ex, id consequat orci sollicitudin in. Etiam dignissim ante eu felis ullamcorper volutpat. Maecenas blandit metus dictum libero molestie scelerisque. Duis porta ultrices nulla sodales convallis. Cras luctus leo nibh, id condimentum sapien convallis et. Donec pulvinar felis vel nisi iaculis ullamcorper. Ut viverra cursus sagittis. Praesent sollicitudin elit vitae pellentesque iaculis.Aenean faucibus cursus arcu, non facilisis tellus ultricies tempus. Integer luctus lectus eu est mattis ultrices. Fusce aliquam elit vitae libero venenatis rutrum. Nunc quis urna sed lorem finibus semper. Cras varius ultricies tellus sed sollicitudin. Suspendisse tincidunt viverra nulla, et vulputate lorem pellentesque viverra. Praesent eu nisl urna. Etiam eget ante sodales mi venenatis fermentum eu at augue. Curabitur tristique ultrices fringilla. Pellentesque dapibus enim congue imperdiet pulvinar. Nullam ac ipsum mauris. Aliquam a ante justo. Sed ac justo eu enim lacinia volutpat. Cras eget turpis iaculis, rutrum leo fermentum, hendrerit leo.Duis quis maximus diam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut efficitur laoreet dui id cursus. Morbi tincidunt, tortor vitae blandit tristique, libero libero hendrerit sem, in auctor purus tellus vitae sapien. Pellentesque sed auctor sem. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Cras gravida imperdiet tellus ut luctus. In ac lacinia neque. Curabitur vitae venenatis nulla. Maecenas leo ante, semper non mi non, scelerisque consequat diam.Fusce cursus consequat fringilla. Curabitur a orci sit amet lorem ultrices ornare ac et sem. Nullam tortor est, eleifend quis tempus vitae, pulvinar ac mi. Morbi pellentesque ornare cursus. Curabitur eleifend, tortor eu tristique dapibus, ex augue porta erat, a placerat urna purus in erat. Quisque finibus metus rutrum ligula malesuada, a molestie magna pellentesque. In rhoncus iaculis porta. Nulla in cursus velit.Nam fermentum urna vel feugiat consequat. Etiam vel dapibus neque. Integer eget velit eget mauris tristique tincidunt. Morbi auctor non massa ac condimentum. Pellentesque varius ultrices enim nec ornare. Aenean commodo, ante sed dictum suscipit, nunc nunc molestie turpis, vitae scelerisque augue quam at neque. Praesent tincidunt lobortis mattis. Cras suscipit, metus in porta vehicula, felis elit consequat ex, vitae placerat ligula sem sed nisl. Nulla egestas dui cursus dictum vulputate. Donec efficitur iaculis orci, in pulvinar nulla pharetra a. Vestibulum et lacinia eros. Fusce nec purus at velit volutpat venenatis ac nec ante.Fusce placerat facilisis neque vitae fermentum. Cras ac pellentesque ante, ac tempor ante. Interdum et malesuada fames ac ante ipsum primis in faucibus. Suspendisse potenti. Donec commodo nulla vel nisl commodo, dignissim ornare nisi luctus. Mauris a vehicula diam. Nullam et diam nisi. Phasellus eget congue mauris. Aliquam quis viverra ex. Nulla tempus sit amet ipsum eget ullamcorper. Cras vehicula sem vel bibendum finibus. Quisque interdum mollis lobortis. Nullam tempus, quam nec placerat lobortis, turpis libero ullamcorper leo, non suscipit enim nibh nec lorem. Vivamus dapibus, augue ut fringilla congue, quam metus viverra est, sit amet ullamcorper nibh nulla quis libero.Aliquam malesuada eros ut aliquet congue. Pellentesque non tortor in lectus ullamcorper dictum ut quis risus. Suspendisse potenti. Aenean eget nunc ex. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Mauris placerat, diam nec tincidunt feugiat, metus mi congue lectus, vel sagittis erat arcu in purus. Praesent nec ipsum tempus, tempor magna a, posuere tortor. Phasellus quis leo et purus ultrices malesuada eleifend convallis urna. Praesent lacinia efficitur ex eu varius. Duis faucibus sagittis scelerisque. Aenean a ex ante. Maecenas dapibus nec purus posuere venenatis. Integer faucibus nulla quis pretium elementum.
          </Text>
        </ScrollView>
      </View>
      <PageFooter />
    </>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: "#00BBFF",
    marginTop: 30,
    marginLeft: 5,
    paddingVertical: 5,
    paddingLeft: 10,
    fontFamily: "FuturaLT-Bold",
    fontSize: 18,
    textTransform: "uppercase",
    lineHeight: 27,
    letterSpacing: .06
  },
  text: {
    paddingHorizontal: 15,
    paddingBottom: 95,
    fontFamily: "FuturaLT",
    fontWeight: 400,
    fontSize: 16,
    lineHeight: 30,
    // textTransform: "uppercase"
  }
});