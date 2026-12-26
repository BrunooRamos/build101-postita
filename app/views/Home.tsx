import { ScrollProgress } from "../components/ScrollProgress";
import { Hero } from "../components/Hero";
import { EventSection } from "../components/EventSection";
import { PressSection } from "../components/Press";
import { Recap } from "../components/Recap";
import { Fotos } from "../components/Fotos";
import { Founders } from "../components/Founders";
import { Sponsors } from "../components/Sponsors";
import { Mentors } from "../components/Mentors";
import { Jury } from "../components/Jury";
import { FAQ } from "../components/FAQ";
import { SiteFooter, SiteNav } from "../components/SiteChrome";
import { WrappedBanner } from "../components/WrappedBanner";
import { FollowSection } from "../components/Socials";
import { KonamiMatrix } from "../components/KonamiMatrix";
import { DeployFX } from "../components/DeployFX";
import { FakeCrash } from "../components/FakeCrash";
import { StructuredData } from "../components/StructuredData";
import type { Lang } from "../i18n";

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <StructuredData lang={lang} />
      <ScrollProgress />
      <KonamiMatrix />
      <DeployFX />
      <FakeCrash />

      <WrappedBanner lang={lang} />
      <SiteNav lang={lang} />

      <main>
        <Hero lang={lang} />
        <EventSection lang={lang} />
        <PressSection lang={lang} />
        <Recap lang={lang} />
        <Fotos />
        <Jury lang={lang} />
        <Sponsors lang={lang} />
        <Founders lang={lang} />
        <Mentors lang={lang} />
        <FAQ lang={lang} />

        <FollowSection lang={lang} />
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
