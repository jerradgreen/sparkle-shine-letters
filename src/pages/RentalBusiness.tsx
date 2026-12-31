import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PerformantImage from '@/components/PerformantImage';
import { DollarSign, Package, Percent, ShieldCheck, ArrowRight, CreditCard } from 'lucide-react';

const heroImage = '/images/hero-rental-setup.webp';

const storyCards = [
  {
    name: 'C&D Marquees',
    blurb: 'A rental brand built around photo-ready marquee light setups.',
    image: '/images/cd-marquees/all-the-feels-marquee.webp',
    alt: 'ALLTHEFEELS marquee lights at an outdoor C&D Marquees event setup',
    to: '/rental-inventory#cd-marquees-story',
  },
  {
    name: 'DJ Franco Events',
    blurb: 'An existing event business adding marquee letters as a premium upsell.',
    image: '/images/cd-marquees/love-marquee-balloon-backdrop.webp',
    alt: 'LOVE marquee lights with a red and pink balloon backdrop',
    to: '/marquee-letters-for-event-pros',
  },
];

const guides = [
  {
    to: '/rental-business/startup-cost',
    title: 'How Much Does It Cost to Start a Marquee Letter Rental Business?',
    blurb: 'Budget ranges, what to buy first, and where the money actually goes.',
  },
  {
    to: '/rental-business/building-a-scalable-inventory',
    title: 'How to Build a Scalable Marquee Letter Rental Inventory',
    blurb: 'Character selection strategy that keeps your calendar booked.',
  },
  {
    to: '/rental-business/profitability',
    title: 'Is a Marquee Letter Rental Business Profitable?',
    blurb: 'Per-event revenue examples, operating costs, and what drives results.',
  },
];

const RentalBusiness = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>How to Start a Marquee Letter Rental Business | Vintage Marquee Lights</title>
        <meta name="description" content="A step-by-step guide to starting a marquee letter rental business: startup costs, which inventory to buy first, pricing your rentals, financing, and commercial-grade equipment." />
        <link rel="canonical" href="https://inventory.vintagemarqueelights.com/rental-business" />
      </Helmet>

      <Navigation />

      <main className="relative">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <PerformantImage
              src={heroImage}
              alt="Commercial-grade marquee letters set up at an event"
              className="w-full h-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          </div>

          <div className="relative container mx-auto px-4 py-20 md:py-28">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">Business Guide</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                How to Start a Marquee Letter Rental Business
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                Startup costs, inventory strategy, profit margins, and the equipment decisions that separate a real rental operation from an expensive hobby.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 h-auto py-3 text-lg">
                  <Link to="/quote/rental-inventory">Get Package Pricing</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="py-3 h-auto text-lg">
                  <a href="#guides">Read the Guides</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <article className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            {/* Intro */}
            <div className="max-w-3xl mx-auto space-y-6 mb-16">
              <p className="text-base text-muted-foreground leading-relaxed">
                Marquee letter rentals are one of the highest-margin segments in the event industry. From weddings and corporate galas to school dances, fundraisers, and private parties, the demand for oversized illuminated letters continues to grow year over year. Operators who enter this market with the right inventory and a clear booking strategy can build a sustainable, highly profitable business with relatively low overhead.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Success in this space depends on two critical factors: choosing durable, commercial-grade inventory that can withstand repeated transport and setup, and making smart character selections that maximize booking flexibility across a wide range of events. Operators who get both right position themselves to dominate their local market.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                This page is the how-to guide. When you're ready to compare packages and buy, see our{' '}
                <Link to="/rental-inventory" className="text-primary hover:underline font-semibold">commercial-grade marquee letter rental inventory packages</Link>. Weighing a franchise or licensing program? Read{' '}
                <Link to="/start-marquee-rental-business" className="text-primary hover:underline font-semibold">independent ownership vs. franchise programs</Link>.
              </p>
            </div>

            {/* Customer stories */}
            <section className="mb-20">
              <div className="max-w-3xl mx-auto text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">See two real customer paths</h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Some customers use VML inventory to launch a dedicated marquee rental brand, while others add marquee letters to an event business they already operate. C&amp;D Marquees and DJ Franco Events show both sides of that opportunity.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {storyCards.map((story) => (
                  <Link key={story.name} to={story.to} className="group">
                    <Card className="overflow-hidden h-full transition-all hover:border-primary/50 hover:shadow-lg">
                      <div className="h-48 overflow-hidden">
                        <PerformantImage
                          src={story.image}
                          alt={story.alt}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                          {story.name}
                          <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{story.blurb}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>

            {/* Content panels */}
            <div className="space-y-8 mb-20">
              <section className="rounded-2xl border border-border bg-card p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary"><DollarSign className="w-6 h-6" /></span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Startup Costs &amp; Initial Investment</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Inventory is the largest startup cost, and the amount depends on the package you launch with. Current{" "}
                    <Link to="/rental-inventory#packages" className="text-primary hover:underline font-semibold">rental inventory package prices</Link>{" "}
                    are $12,600 delivered for the 25-piece Starter Pack, $25,200 for the 66-piece Pro Pack, and $34,800 for the 112-piece Elite Pack.{" "}
                    <a
                      href="https://vintagemarqueelights.approvepayments.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-semibold"
                    >
                      Financing available for qualified buyers
                    </a>
                    . Beyond the inventory itself, plan for replacement LED bulbs, basic marketing materials, and a storage solution that keeps your inventory organized and accessible.
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    The upfront cost is significant, but the same inventory can be rented repeatedly, so ongoing inventory costs stay low after the purchase. How quickly that pays off depends on your bookings, pricing, and operating costs.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary"><CreditCard className="w-6 h-6" /></span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Preserve Cash Flow While You Build Your Inventory</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-5">
                    <p className="text-base text-muted-foreground leading-relaxed">
                      You don't have to pay for your entire inventory package upfront. Qualified buyers can apply for equipment financing through APPROVE and spread the purchase across monthly payments — keeping cash available for transportation, storage, insurance, and the marketing that fills your calendar while the inventory starts working for you.
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      Payments as low as $295/month are available on select packages. Actual payment amounts, rates, and terms vary by applicant and package and are subject to lender approval.
                    </p>
                    <p className="text-sm text-muted-foreground/90 leading-relaxed">
                      APPROVE is an equipment-financing platform that connects applicants with a network of third-party lenders. APPROVE is not the lender, and all financing is subject to lender approval.
                    </p>
                  </div>
                  <div className="flex flex-col justify-center gap-4 rounded-xl border border-border bg-card p-6">
                    <p className="text-sm font-semibold text-foreground">See what you may qualify for</p>
                    <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-auto py-3 text-base whitespace-normal text-center leading-snug">
                      <a
                        href="https://vintagemarqueelights.approvepayments.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Explore Financing Through APPROVE
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="h-auto py-3 text-base">
                      <Link to="/quote/rental-inventory">Get Package Pricing</Link>
                    </Button>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary"><Package className="w-6 h-6" /></span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Choosing the Right Letters &amp; Inventory First</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-6">
                    <p className="text-base text-muted-foreground leading-relaxed">
                      The 36-inch marquee letter has become the industry standard for rental operators. It's large enough to create visual impact at events but manageable enough for a single person to transport and set up. Starting with a full A–Z alphabet, a complete set of numbers (0–9), and popular word toppers like "MR &amp; MRS," "LOVE," and "THE" gives you the widest booking potential from day one.
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      Upgrade options include 48-inch letters for larger venues and stage displays, LED neon-style bulbs for a modern glow, and color-changing bulbs for events that need adjustable color. These options let you expand your service offering and respond to a wider range of client requests without replacing your core inventory.
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      Versatility matters far more than novelty when building your first inventory. High-demand characters that work across weddings, birthdays, corporate events, and holiday parties will generate significantly more revenue than specialty or one-off pieces. Focus on characters that book consistently before expanding into niche items.
                    </p>
                  </div>
                  <PerformantImage
                    src="/images/cd-marquees/new-edition-marquee.webp"
                    alt="NEW EDITION marquee lights with a black and silver balloon backdrop"
                    className="w-full h-64 md:h-80 object-cover rounded-xl"
                  />
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary"><Percent className="w-6 h-6" /></span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Revenue Examples &amp; What Drives Results</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    As an illustration, a 36-inch marquee letter commonly rents for $75–$125 per letter per event. Many bookings include 4–6 characters, or roughly $400–$700 or more in gross revenue per event. At 3–5 bookings per month, that example works out to roughly $1,200–$3,500+ in monthly gross revenue from the same inventory.
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    These are illustrative gross revenue figures before your costs — transportation, labor, storage, insurance, marketing, bulb replacement, and any financing — and are not a guarantee of income. Because commercial-grade letters are built for durability and frequent transport, the same inventory can keep being rented for years. Scaling is straightforward: as demand grows, you add more inventory and expand your service area.
                  </p>
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary"><ShieldCheck className="w-6 h-6" /></span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Commercial-Grade vs Cheap Imports</h2>
                </div>
                <div className="space-y-6">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Not all marquee letters are created equal. Commercial-grade letters are built with steel frames, professional powder-coat finishes, and serviceable LED wiring systems designed to handle the demands of repeated rental use. They're engineered to survive transport, outdoor setups, and years of continuous operation without structural or electrical failure.
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Cheap imports and consumer-grade decorative letters may look similar in photos, but they lack the structural integrity and wiring quality needed for professional rental operations. Thin materials warp, poor wiring fails, and replacement costs add up quickly. For serious operators building a real business, commercial-grade inventory isn't optional — it's essential.
                  </p>
                </div>
              </section>
            </div>

        {/* LuxeMarquees packages for rental businesses */}
        <section id="luxemarquees-packages" aria-labelledby="luxe-packages-heading" className="px-4 pb-12 md:pb-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[#090d18] text-white shadow-xl">
            <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
            <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <figure className="min-w-0">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster="/images/luxe-video-poster.jpg"
                  aria-label="LuxeMarquees animated LED letters in action"
                  className="aspect-video w-full rounded-xl bg-black"
                  width="1280"
                  height="720"
                >
                  <source src="https://cdn.shopify.com/videos/c/o/v/4f172efa8c844667ab4ed366f454238f.mp4" type="video/mp4" />
                  <a href="https://cdn.shopify.com/videos/c/o/v/4f172efa8c844667ab4ed366f454238f.mp4">Watch the LuxeMarquees video</a>
                </video>
                <figcaption className="mt-3 text-sm text-slate-300">Watch animated LED letters in action · 28 seconds · Sound on</figcaption>
              </figure>
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">Just released · LuxeMarquees</p>
                <h2 id="luxe-packages-heading" className="mb-4 text-2xl font-bold leading-tight md:text-3xl">Be among the first in your area.</h2>
                <p className="mb-6 leading-relaxed text-slate-300">Bring something new to your market with newly released animated LED letters from LuxeMarquees. Be among the first rental companies in your area to offer them. Packages are available for purchase by rental companies and event production businesses looking to expand their inventory.</p>
                <Button asChild size="lg" className="h-auto whitespace-normal bg-cyan-300 py-3 text-center font-semibold text-slate-950 hover:bg-cyan-200">
                  <a href="https://luxemarquees.jerradgreen.digital" target="_blank" rel="noopener noreferrer">Explore LuxeMarquees Packages →</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

            {/* Guides */}
            <section id="guides" className="mb-20 scroll-mt-24">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Explore Detailed Guides</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                Below are in-depth resources to help you plan and structure your rental business properly.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {guides.map((guide) => (
                  <Link key={guide.to} to={guide.to} className="group">
                    <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg">
                      <CardContent className="p-6 flex flex-col h-full">
                        <h3 className="font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{guide.blurb}</p>
                        <span className="mt-auto text-sm font-semibold text-primary inline-flex items-center gap-1">
                          Read guide <ArrowRight className="w-4 h-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="rounded-2xl border border-primary/20 bg-primary/5 p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Launch?</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
                If you're ready to build a marquee letter rental business with inventory that's built for the long haul, explore our{' '}
                <Link to="/rental-inventory" className="text-primary hover:underline font-semibold">complete commercial rental inventory packages</Link>. We manufacture commercial-grade marquee letters designed specifically for rental operators who demand durability, reliability, and professional presentation.
              </p>
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 text-lg h-auto">
                <Link to="/quote/rental-inventory">Request Inventory Pricing</Link>
              </Button>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default RentalBusiness;
