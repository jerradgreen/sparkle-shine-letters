import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const StartMarqueeRentalBusiness = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Start a Marquee Letter Rental Business (No Franchise Fees) | Vintage Marquee Lights</title>
        <meta name="description" content="Starting a marquee letter rental business? Compare franchise and licensing programs with independent ownership, and buy commercial-grade inventory with no annual fees." />
        <link rel="canonical" href="https://inventory.vintagemarqueelights.com/start-marquee-rental-business" />
      </Helmet>

      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-12">

        <nav className="text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/rental-business" className="hover:text-primary">Rental Business Hub</Link>
          <span className="mx-2">/</span>
          <span>Start a Business</span>
        </nav>

        <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
          Start a Marquee Letter Rental Business Without the Franchise Fees
        </h1>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          The marquee letter rental industry is booming, driven by weddings, corporate events, and social media photo moments. But if you are researching how to start a marquee rental business, you have likely run into companies offering licensing programs or franchise opportunities. Before you sign a contract that locks you into annual fees and territory restrictions, you need to understand the alternative: independent ownership.
        </p>

        <div className="mb-10 rounded-lg overflow-hidden">
          <img
            src="/images/hero-rental-setup.webp"
            alt="Rental business team setting up large illuminated marquee letters spelling THE GREENS at an outdoor wedding venue"
            className="w-full object-cover max-h-[480px]"
            loading="lazy"
          />
        </div>

        <div className="bg-muted rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The Truth About Marquee Rental Franchises</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Licensing programs and franchises pitch a "business in a box," but they come with significant long-term costs. When you join a franchise program like Alpha-Lit or LED Marquee, you are not just buying inventory. You are buying the right to use their name, and that right comes with strings attached.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-background p-5 rounded border border-border">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <span className="text-destructive">✕</span> Franchise Programs
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Ongoing annual licensing fees or royalties</li>
                <li>• You do not own the brand name or website</li>
                <li>• Strict territory restrictions on where you can rent</li>
                <li>• Required to buy from a single designated supplier</li>
                <li>• Difficult to add other products (photo booths, neons)</li>
                <li>• If you leave the program, you lose your reviews and brand equity</li>
              </ul>
            </div>
            <div className="bg-background p-5 rounded border border-primary/30 shadow-sm">
              <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                <span className="text-primary">✓</span> Independent Ownership
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Zero ongoing fees or royalties. Keep 100% of your revenue.</li>
                <li>• You own your brand name, website, and Google reviews</li>
                <li>• No territory restrictions. Expand wherever you want.</li>
                <li>• Buy from any supplier to get the best pricing and quality</li>
                <li>• Add any product or service your market demands</li>
                <li>• Every event builds permanent equity in your own business</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Why Independent Operators Choose Vintage Marquee Lights</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            At Vintage Marquee Lights, we do not sell franchises. We manufacture commercial-grade marquee letters designed specifically for the rental industry, and we sell them directly to independent entrepreneurs. You buy the inventory, and you own the business. It is that simple.
          </p>

          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="text-lg font-semibold text-foreground mb-1">Commercial-Grade Durability</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our letters are built from heavy-gauge steel with a scratch-resistant powder-coat finish. They are engineered to withstand the loading, unloading, and repeated setups that destroy cheaper retail signs. These are revenue-producing assets built for a 10+ year lifespan.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="text-lg font-semibold text-foreground mb-1">Extra-Deep, Self-Standing Design</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Time is money on an event setup. Our letters feature a wide base and extra depth so they stand entirely on their own. No rigging, no propping, no sandbags required. You can set up a full phrase in minutes.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="text-lg font-semibold text-foreground mb-1">Complete Starter Packages</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Instead of guessing which letters you need, we offer complete{' '}
                <Link to="/rental-inventory" className="text-primary hover:underline font-semibold">commercial-grade marquee letter rental inventory packages</Link>{' '}
                based on years of booking data. You get the exact mix of vowels, consonants, and numbers needed to service multiple weddings or corporate events in the same weekend.
              </p>
            </div>
          </div>
        </div>



        <div className="mb-12 rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[160px_1fr] md:items-center">
            <img
              src="/images/cd-marquees/cd-marquees-founders.webp"
              alt="Dion and Chantal Powell with C&D Marquees letters"
              className="h-40 w-full rounded-xl object-cover shadow-sm"
              loading="lazy"
            />
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Customer proof</p>
              <h2 className="mb-3 text-2xl font-semibold text-foreground">C&amp;D Marquees shows the startup path</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Dion and Chantal Powell used VML marquee lights as the foundation for C&amp;D Marquees, a dedicated event rental brand built around photo-ready marquee light setups. Their story is the clearest example of the independent ownership path: buy durable inventory, build your own local brand, and keep the customer relationships you create.
              </p>
              <Link to="/rental-inventory#cd-marquees-story" className="text-primary hover:underline font-semibold text-sm">
                Read the full C&amp;D Marquees customer story
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The Financial Picture: Illustrative Examples</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            As an illustration, a typical "MR &amp; MRS" or "LOVE" setup rents for $300 to $600 depending on your market. Corporate setups spelling a company name or hashtag often rent for $700 to $1,500+. These are gross revenue examples before your costs, not a guarantee of income.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            With independent ownership there are no annual licensing fees or royalties taken out of that revenue. You still carry your own costs — storage, transportation, labor, insurance, marketing, and any financing — and how quickly the inventory pays off depends on your bookings and pricing.
          </p>
          <Link to="/rental-business/profitability" className="text-primary hover:underline font-semibold text-sm">
            Read our deep dive into marquee rental profitability and pricing strategy
          </Link>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Ready to Build Your Own Brand?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We have helped hundreds of entrepreneurs launch successful, independent marquee rental businesses across the country. If you are ready to own your inventory and keep 100% of your profits, we want to talk to you.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/quote/rental-inventory"
              className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded font-bold text-lg hover:opacity-90 transition-opacity shadow-sm"
            >
              Request Package Pricing
            </Link>
            <Link
              to="/rental-inventory"
              className="inline-block border-2 border-primary text-primary px-8 py-4 rounded font-bold text-lg hover:bg-primary/10 transition-colors"
            >
              View Rental Inventory Packages
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Already run an event business?{' '}
            <Link to="/marquee-letters-for-event-pros" className="text-primary hover:underline font-semibold">See marquee letters for event professionals</Link>.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            You can also visit our separate{' '}
            <a href="https://own.vintagemarqueelights.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">business ownership portal</a>.
          </p>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default StartMarqueeRentalBusiness;
