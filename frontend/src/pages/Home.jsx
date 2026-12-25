import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";
import { AmenitiesBento } from "@/components/AmenitiesBento";
import { VendorMarquee } from "@/components/VendorMarquee";
import { Sponsors } from "@/components/Sponsors";
import { SectionHeading } from "@/components/SectionHeading";
import { Link } from "react-router-dom";
import { SOCIETY } from "@/lib/data";

const Home = () => (
  <div data-testid="home-page">
    <Hero />

    {/* About preview */}
    <section className="py-24 md:py-32 px-6 md:px-10 bg-brand-ivory">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <div className="md:col-span-6">
          <SectionHeading
            overline="The Community"
            title={
              <>
                Four acres of green,
                <br />
                <span className="italic text-brand-gold">438 families, one address.</span>
              </>
            }
            lead="iTowers Exente is a thoughtfully crafted Kolte-Patil community in Konappana Agrahara — a 10-minute walk to Infosys, GE, TCS and the rest of Electronic City's most vibrant tech campuses."
            testId="home-about-heading"
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/about"
              data-testid="home-about-cta"
              className="inline-flex items-center px-6 py-3 rounded-full bg-brand-forest text-brand-ivory text-sm font-medium hover:bg-brand-leaf transition-colors"
            >
              About iTowers Exente
            </Link>
            <a
              href={SOCIETY.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-full border border-brand-forest/30 text-brand-forest text-sm font-medium hover:bg-brand-sage transition-colors"
            >
              View on Maps
            </a>
          </div>
        </div>
        <div className="md:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/images/exterior3.jpg"
            alt="Exente exterior"
            className="rounded-2xl object-cover h-56 md:h-80 w-full"
          />
          <img
            src="/images/gardens.jpg"
            alt="Gardens"
            className="rounded-2xl object-cover h-56 md:h-80 w-full mt-10"
          />
          <img
            src="/images/pool.jpg"
            alt="Pool"
            className="rounded-2xl object-cover h-56 md:h-80 w-full -mt-8"
          />
          <img
            src="/images/clubhouse.jpg"
            alt="Clubhouse"
            className="rounded-2xl object-cover h-56 md:h-80 w-full"
          />
        </div>
      </div>
    </section>

    <AmenitiesBento />
    <VendorMarquee />
    <Sponsors />
    <QuickLinks />
  </div>
);

export default Home;
