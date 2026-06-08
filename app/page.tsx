import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Quality } from "@/components/Quality";
import { Services } from "@/components/Services";
import { WeeklyMenu } from "@/components/WeeklyMenu";
import { Sourcing } from "@/components/Sourcing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getHeroSlides, getImage } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [slides, aboutImg, spiceImg, servicesImg, sourcingImg] = await Promise.all([
    getHeroSlides(),
    getImage("about"),
    getImage("spice"),
    getImage("servicesDish"),
    getImage("sourcing"),
  ]);

  return (
    <main className="relative">
      <Nav />
      <Hero slides={slides} />
      <About image={aboutImg} />
      <Quality spiceImage={spiceImg} />
      <Services dishImage={servicesImg} />
      <WeeklyMenu />
      <Sourcing image={sourcingImg} />
      <Contact />
      <Footer />
    </main>
  );
}
