import React from "react";
import theme from "../theme.json";
import contentJson from "../content.json";
import AurelleHeader2 from "../components/AurelleHeader2/AurelleHeader2";
import AurelleHero2 from "../components/AurelleHero2/AurelleHero2";
import AurelleAbout2 from "../components/AurelleAbout2/AurelleAbout2";
import AurelleArrivals2 from "../components/AurelleArrivals2/AurelleArrivals2";
import AurelleCraft2 from "../components/AurelleCraft2/AurelleCraft2";
import AurelleCollections2 from "../components/AurelleCollections2/AurelleCollections2";
import AurelleBridal2 from "../components/AurelleBridal2/AurelleBridal2";
import AurelleJewellery2 from "../components/AurelleJewellery2/AurelleJewellery2";
import AurelleContact2 from "../components/AurelleContact2/AurelleContact2";
import AurelleFooter2 from "../components/AurelleFooter2/AurelleFooter2";

const sections: Record<string, React.ComponentType<{ data?: any }>> = {
  Header: AurelleHeader2,
  Hero: AurelleHero2,
  About: AurelleAbout2,
  NewArrivals: AurelleArrivals2,
  Craftsmanship: AurelleCraft2,
  Collections: AurelleCollections2,
  Bridal: AurelleBridal2,
  Jewellery: AurelleJewellery2,
  Contact: AurelleContact2,
  Footer: AurelleFooter2,
};

const themeStyle = Object.fromEntries(
  Object.entries(theme.variables).map(([name, value]) => [name, value]),
) as React.CSSProperties;

const contentSections = (contentJson as any)?.sections || {};
const sectionVariants = theme.sectionVariants as Record<string, string>;

export default function App() {
  return (
    <main data-site-theme-root style={themeStyle}>
      {theme.homeSectionOrder.map((name) => {
        const Section = sections[name];
        const variantKey = sectionVariants[name];
        const data = variantKey ? contentSections?.[name]?.[variantKey] : undefined;
        return Section ? <Section key={name} data={data} /> : null;
      })}
    </main>
  );
}
