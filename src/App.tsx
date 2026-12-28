import React from "react";
import theme from "../theme.json";
import contentJson from "../content.json";
import TemporaHeader1 from "../components/TemporaHeader1/TemporaHeader1";
import TemporaHero1 from "../components/TemporaHero1/TemporaHero1";
import TemporaAbout1 from "../components/TemporaAbout1/TemporaAbout1";
import TemporaArrivals1 from "../components/TemporaArrivals1/TemporaArrivals1";
import TemporaCraft1 from "../components/TemporaCraft1/TemporaCraft1";
import TemporaCollections1 from "../components/TemporaCollections1/TemporaCollections1";
import TemporaBridal1 from "../components/TemporaBridal1/TemporaBridal1";
import TemporaJewellery1 from "../components/TemporaJewellery1/TemporaJewellery1";
import TemporaContact1 from "../components/TemporaContact1/TemporaContact1";
import TemporaFooter1 from "../components/TemporaFooter1/TemporaFooter1";

const sections: Record<string, React.ComponentType<{ data?: any }>> = {
  Header: TemporaHeader1,
  Hero: TemporaHero1,
  About: TemporaAbout1,
  NewArrivals: TemporaArrivals1,
  Craftsmanship: TemporaCraft1,
  Collections: TemporaCollections1,
  Bridal: TemporaBridal1,
  Jewellery: TemporaJewellery1,
  Contact: TemporaContact1,
  Footer: TemporaFooter1,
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
