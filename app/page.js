import Image from 'next/image';
import styles from './page.module.css';

// Buy section
function PropertyCard({ imageSrc, price, title, location, beds, baths, size }) {
  return (
    <div className={styles.propertyCard}>
      <div className={styles.cardImageContainer}>
        <Image 
          src={imageSrc} 
          alt={title} 
          width={400} 
          height={250} 
          className={styles.cardImg} 
          unoptimized 
        />
        <span className={styles.priceTag}>{price}</span>
      </div>
      <div className={styles.cardDetails}>
        <h3>{title}</h3>
        <p className={styles.cardLoc}>📍 {location}</p>
        <div className={styles.cardFeatures}>
          <span>🛏️ {beds} Beds</span>
          <span>🛁 {baths} Baths</span>
          <span>📐 {size} sq ft</span>
        </div>
      </div>
    </div>
  );
}

//  Rent Section
function RentalRow({ imageSrc, badge, title, price, description }) {
  return (
    <div className={styles.rentalRow}>
      <div className={styles.rentalVisual}>
        <Image 
          src={imageSrc} 
          alt={title} 
          width={500} 
          height={350} 
          className={styles.rentalImg} 
          unoptimized 
        />
      </div>
      <div className={styles.rentalText}>
        <span className={styles.rentalBadge}>{badge}</span>
        <h3>{title}</h3>
        <p className={styles.rentalPrice}>{price}</p>
        <p className={styles.rentalDesc}>{description}</p>
        <button className={styles.secondaryButton}>Schedule a Viewing</button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      
      {/* Navigation Bar */}
      <nav className={styles.navigationBar}>
        <div className={styles.brandLogo}>
          VALARY<span className={styles.accentText}>HOMES</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#buy" className={styles.navLinkItem}>Buy</a>
          <a href="#rent" className={styles.navLinkItem}>Rent</a>
          <a href="#viewhouses" className={styles.navLinkItem}>Explore Homes</a>
        </div>
        <button className={styles.ctaButton}>BOOK CONSULTATION</button>
      </nav>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        {/* Left Column: Content */}
        <div className={styles.contentColumn}>
          <div>
            <span className={styles.tagline}>Welcome to Valary Homes</span>
            <h1 className={styles.mainHeadline}>
              Your Story Begins <br />
              <span className={styles.italicSerif}>At Home.</span>
            </h1>
            <p className={styles.subParagraph}>
              Discover a curated collection of premium properties designed entirely for sophisticated modern living.
            </p>
          </div>

          {/* Search Component */}
          <div className={styles.searchWidget}>
            <div className={styles.searchTabs}>
              <span className={styles.activeTab}>BUY</span>
              <span>RENT</span>
              <span>SELL</span>
            </div>
            <div className={styles.searchForm}>
              <input 
                type="text" 
                placeholder="Enter neighborhood or property style..." 
                className={styles.searchInput} 
              />
              <button className={styles.searchButton}>Explore Estates</button>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Display */}
        <div className={styles.visualColumn}>
          <Image 
            src="/imgs/image2.jpeg" 
            alt="Luxury Architecture" 
            width={1000}
            height={800}
            className={styles.heroImage}
            unoptimized 
          />
          <div className={styles.floatingCard}>
            <p className={styles.cardTag}>Featured Listing</p>
            <p className={styles.cardTitle}>The Obsidian Villa, Malibu</p>
          </div>
        </div>
      </section>

      {/* Main Content Sections Wrapper */}
      <div className={styles.sectionsWrapper}>

        {/* 1. Buy Section */}
        <section id="buy" className={styles.sectionWrapper}>
          <div className={styles.sectionHeader}>
            <h2>Featured Properties For Sale</h2>
            <p>Handpicked luxury investments in prime locations.</p>
          </div>
          
          <div className={styles.propertyGrid}>
            <PropertyCard 
              imageSrc="/imgs/image1.jpeg"
              price="KES 45,000,000"
              title="The Emerald Crest"
              location="Kilimani, Nairobi"
              beds={4}
              baths={5}
              size="3,500"
            />
            <PropertyCard 
              imageSrc="/imgs/image2.jpeg"
              price="KES 85,000,000"
              title="The Sapphire Penthouse"
              location="Westlands, Nairobi"
              beds={3}
              baths={4}
              size="4,200"
            />
          </div>
        </section>

        {/* 2. Rent Section */}
        <section id="rent" className={styles.sectionWrapperDark}>
          <div className={styles.sectionHeader}>
            <h2>Premium Rental Collection</h2>
            <p>Experience sophisticated living with flexible lease options.</p>
          </div>

          <div className={styles.rentalContainer}>
            <RentalRow 
              imageSrc="/imgs/image3.jpeg"
              badge="Available Now"
              title="The Obsidian Executive Suites"
              price="KES 250,000 / month"
              description="Fully serviced ultra-modern apartment featuring panoramic city views, private elevator access, and a 24/7 concierge desk."
            />
          </div>
        </section>

        {/* 3. Explore Homes  */}
        <section id="viewhouses" className={styles.ctaSectionWrapper}>
          <div className={styles.ctaContent}>
            <h2>Take a Virtual Architectural Tour</h2>
            <p>Can't visit in person? Experience high-definition immersive walks through our digital walkthrough portal.</p>
            <div className={styles.ctaActionButtons}>
              <button className={styles.primaryActionButton}>Launch 3D Tour</button>
              <button className={styles.outlineActionButton}>Talk to an Agent</button>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
