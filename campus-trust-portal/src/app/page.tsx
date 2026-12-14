import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstallGuide } from "@/components/InstallGuide";
import { Versions } from "@/components/Versions";
import { getPortalData } from "@/lib/github";

export default async function Home() {
  const data = await getPortalData();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header current={data.current} />
      <main className="flex-1">
        <Hero data={data} />
        <Features stats={data.stats} />
        <InstallGuide
          current={data.current}
          fallbackUrl={data.fallbackUrl}
        />
        <Versions
          releases={data.releases}
          ok={data.ok}
          fallbackUrl={data.fallbackUrl}
        />
      </main>
      <Footer />
    </div>
  );
}
