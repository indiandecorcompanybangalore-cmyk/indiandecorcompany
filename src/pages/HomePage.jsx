import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  XCircle,
  Home,
  Building2,
  Briefcase,
  Store,
  Armchair,
  Lightbulb,
  PanelsTopLeft,
  Sofa,
  Sparkles,
  Utensils,
  Crown,
  Layers
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';
import { OpeningScreen } from '../components/ui/OpeningScreen';
import { projectsData } from '../data/projectsData';
import { useLead } from '../context/LeadContext';
import { MetaTags } from '../components/seo/MetaTags';
import { SchemaJsonLd } from '../components/seo/SchemaJsonLd';

// In-memory flag tracking if the opening screen has run during this browser session.
// - Resets to false whenever the user refreshes/reloads the page.
// - Preserved across client-side router navigations (clicking Logo or Home won't replay it).
// - Initialized to true if user landed directly on an inner page like /shop or /about.
let hasShownOpeningScreen = typeof window !== 'undefined'
  ? (window.location.pathname !== '/' && window.location.pathname !== '')
  : false;

export const HomePage = () => {
  const { openConsultation } = useLead();
  const navigate = useNavigate();

  // Hero Carousel State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const heroSlides = [
    {
      titleLine1: "Spaces",
      titleLine2: "That Inspire",
      titleLine3: "Better Living",
      subtitle: "Indian Decor Company (IDC) creates timeless and functional spaces for homes, offices, commercial and hospitality projects across India.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
    },
    {
      titleLine1: "Architectural",
      titleLine2: "Elegance &",
      titleLine3: "Craftsmanship",
      subtitle: "Bespoke custom furniture and turnkey interior architecture engineered for discerning Bangalore homeowners.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90"
    },
    {
      titleLine1: "Designed",
      titleLine2: "For Modern",
      titleLine3: "Workplaces",
      subtitle: "High-performance tech workspaces, corporate offices, and luxury retail flagships delivered on time.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=90"
    }
  ];

  // Section 2: 8-Category Ribbon Mobile Horizontal Scroll State (4 and next 4)
  const categoryRibbonRef = useRef(null);
  const [categoryPage, setCategoryPage] = useState(0);

  const handleCategoryScroll = () => {
    if (categoryRibbonRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryRibbonRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const page = maxScroll > 0 && scrollLeft > maxScroll * 0.4 ? 1 : 0;
      setCategoryPage(page);
    }
  };

  const scrollToCategoryPage = (pageIdx) => {
    if (categoryRibbonRef.current) {
      const { scrollWidth, clientWidth } = categoryRibbonRef.current;
      const targetLeft = pageIdx === 0 ? 0 : (scrollWidth - clientWidth);
      categoryRibbonRef.current.scrollTo({
        left: targetLeft,
        behavior: 'smooth'
      });
      setCategoryPage(pageIdx);
    }
  };

  // Section 3: Featured Projects ("Our Latest Work") Filtering & Horizontal Track
  const latestWorkTrackRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const filteredProjects = projectFilter === 'All'
    ? projectsData
    : projectsData.filter(p =>
        p.category.toLowerCase() === projectFilter.toLowerCase() ||
        (projectFilter.toLowerCase() === 'commercial' && (p.category.toLowerCase() === 'commercial' || p.subCategory?.toLowerCase().includes('commercial')))
      );

  const scrollLatestWork = (direction) => {
    if (latestWorkTrackRef.current) {
      const scrollAmount = latestWorkTrackRef.current.clientWidth * 0.82;
      latestWorkTrackRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Testimonials Carousel State
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonials = [
    {
      quote: "IDC transformed our home into a beautiful, functional space. Their attention to detail and professionalism is exceptional.",
      author: "Priya Sharma",
      role: "Homeowner, Bangalore",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
      serviceLink: "/services/residential-interiors/",
      serviceLabel: "Residential Interiors"
    },
    {
      quote: "Excellent team, great design ideas and timely execution. Highly recommend IDC for office interiors.",
      author: "Rahul Mehta",
      role: "Business Owner",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
      serviceLink: "/services/office-interiors/",
      serviceLabel: "Office Interiors"
    },
    {
      quote: "From design to execution, everything was seamless. Our retail space looks amazing and customer dwell time has doubled!",
      author: "Sneha Iyer",
      role: "Retail Store Owner",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
      serviceLink: "/services/retail-interiors/",
      serviceLabel: "Retail Fitouts"
    }
  ];

  // Video Modal simulation
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Cinematic Opening Screen Portal matching Mockup
  const [showOpeningScreen, setShowOpeningScreen] = useState(!hasShownOpeningScreen);

  useEffect(() => {
    // If the user navigates away from Home, ensure opening screen is marked as shown
    return () => {
      hasShownOpeningScreen = true;
    };
  }, []);

  const handleOpeningScreenComplete = () => {
    hasShownOpeningScreen = true;
    setShowOpeningScreen(false);
  };

  return (
    <div style={{ backgroundColor: '#0F1013', color: '#FFFFFF', minHeight: '100vh', overflowX: 'hidden' }}>
      {showOpeningScreen && (
        <OpeningScreen onComplete={handleOpeningScreenComplete} />
      )}

      <MetaTags
        title="Interior Design & Home Decor Company in Bangalore | IDC"
        description="Looking for a trusted interior decor company in Bangalore? Turnkey home & office interiors, modular kitchens, custom furniture & transparent pricing. Call IDC."
        canonical="https://indiandecorcompany.in/"
      />
      <SchemaJsonLd type="Organization" />
      <SchemaJsonLd type="LocalBusiness" />

      {/* =========================================================================
          SECTION 1: HERO SECTION MATCHING MOCKUP
          ========================================================================= */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '110px',
          paddingBottom: '80px',
          overflow: 'hidden'
        }}
      >
        {/* Cinematic Background Image with Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${heroSlides[currentHeroSlide].image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'background-image 0.8s ease-in-out',
            zIndex: 1
          }}
        >
          {/* Subtle multi-layer gradient to ensure contrast without muddying photography */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(15, 16, 19, 0.92) 0%, rgba(15, 16, 19, 0.65) 50%, rgba(15, 16, 19, 0.35) 100%)'
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, #0F1013 0%, transparent 35%)'
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="container-custom" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ maxWidth: '680px' }}>
            {/* Subtitle / Overline */}
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap'
              }}
            >
              <Link to="/services/residential-interiors/" style={{ color: 'var(--color-gold)', textDecoration: 'none' }}>INTERIOR DESIGN</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>•</span>
              <Link to="/services/modular-furniture/" style={{ color: 'var(--color-gold)', textDecoration: 'none' }}>MODULAR SOLUTIONS</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>•</span>
              <Link to="/services/turnkey-interior-solutions/" style={{ color: 'var(--color-gold)', textDecoration: 'none' }}>TURNKEY PROJECTS</Link>
            </div>

            {/* Huge Serif Display Heading */}
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.8rem, 6.2vw, 5.2rem)',
                lineHeight: 1.05,
                fontWeight: 600,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                marginBottom: '24px'
              }}
            >
              Interior Designers <br />
              in Bangalore <br />
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--color-gold-light)' }}>
                for Homes &amp; Workspaces
              </span>
            </h1>

            {/* Paragraph Text */}
            <p
              style={{
                fontSize: '1rem',
                color: '#D1D5DB',
                lineHeight: 1.65,
                marginBottom: '36px',
                maxWidth: '540px'
              }}
            >
              {heroSlides[currentHeroSlide].subtitle}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
              <Link to="/projects/" className="btn-primary" style={{ padding: '12px 28px' }}>
                <span>Explore Our Work</span>
                <ArrowRight size={16} />
              </Link>

              <button
                onClick={() => setShowVideoModal(true)}
                className="btn-secondary"
                style={{ padding: '11px 24px' }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '2px'
                  }}
                >
                  <Play size={10} fill="#FFFFFF" />
                </div>
                <span>Watch Video</span>
              </button>
            </div>

            {/* Popular Guides Contextual Strip */}
            <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', fontSize: '0.78rem', color: '#9CA3AF' }}>
              <span style={{ color: 'var(--color-gold)', fontWeight: 600, letterSpacing: '0.05em' }}>POPULAR:</span>
              <Link to="/services/modern-indian-interior-design/" style={{ color: '#E5E7EB', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Modern Indian Interiors</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
              <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: '#E5E7EB', textDecoration: 'underline', textUnderlineOffset: '3px' }}>2 BHK Cost Guide</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
              <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: '#E5E7EB', textDecoration: 'underline', textUnderlineOffset: '3px' }}>3 BHK Cost Guide</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
              <Link to="/services/modular-kitchen/" style={{ color: '#E5E7EB', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Modular Kitchens</Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
              <Link to="/furniture-manufacturer/" style={{ color: '#E5E7EB', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Bangalore Workshop</Link>
            </div>
          </div>

          {/* Bottom Bar: Scroll Indicator (Left) & Slide Counter / Navigation (Right) */}
          <div
            style={{
              marginTop: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            {/* Scroll Indicator */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                color: '#9CA3AF',
                textTransform: 'uppercase'
              }}
            >
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem'
                }}
              >
                +
              </span>
              <span>SCROLL</span>
            </div>

            {/* Slide Navigation Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', fontSize: '0.85rem' }}>
                <span style={{ fontWeight: 700, color: '#FFFFFF' }}>0{currentHeroSlide + 1}</span>
                <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>/</span>
                <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>0{heroSlides.length}</span>
              </div>

              {/* Progress Line */}
              <div
                style={{
                  width: '60px',
                  height: '2px',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: `${((currentHeroSlide + 1) / heroSlides.length) * 100}%`,
                    backgroundColor: 'var(--color-gold)',
                    transition: 'width 0.4s ease'
                  }}
                />
              </div>

              {/* Arrows */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setCurrentHeroSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
                  aria-label="Previous Hero Slide"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentHeroSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))}
                  aria-label="Next Hero Slide"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: 8 CATEGORY QUICK-NAV RIBBON MATCHING MOCKUP
          ========================================================================= */}
      <section
        style={{
          backgroundColor: '#121418',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '24px 0'
        }}
      >
        <div className="container-custom">
          <div
            ref={categoryRibbonRef}
            onScroll={handleCategoryScroll}
            className="category-nav-ribbon"
          >
            {[
              { title: 'Residential Interiors', icon: Home, link: '/services/residential-interiors/' },
              { title: 'Modular Kitchens', icon: Utensils, link: '/services/modular-kitchen/' },
              { title: 'Wardrobe Systems', icon: Layers, link: '/services/wardrobe-design/' },
              { title: 'Luxury Villa Interiors', icon: Crown, link: '/services/luxury-villa-interiors/' },
              { title: 'Modern Indian Interiors', icon: Sparkles, link: '/services/modern-indian-interior-design/' },
              { title: 'Corporate Offices', icon: Briefcase, link: '/services/office-interiors/' },
              { title: 'Commercial Spaces', icon: Building2, link: '/services/commercial-interiors/' },
              { title: 'Retail & Showrooms', icon: Store, link: '/services/retail-interiors/' },
              { title: 'Modular Furniture', icon: Armchair, link: '/services/modular-furniture/' },
              { title: 'False Ceiling & Lighting', icon: Lightbulb, link: '/services/false-ceiling/' },
              { title: 'Wall Décor & Panels', icon: PanelsTopLeft, link: '/services/wall-decor-panels/' },
              { title: 'Custom Furniture', icon: Sofa, link: '/services/custom-furniture/' }
            ].map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <Link
                  key={idx}
                  to={cat.link}
                  className="category-nav-item group"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div
                    className="cat-icon-box"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-gold)',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <IconComp size={20} />
                  </div>
                  <span
                    className="cat-title-text"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: '#E5E7EB',
                      lineHeight: 1.3
                    }}
                  >
                    {cat.title}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Pagination Indicator Dots (First 4 / Next 4) */}
          <div className="category-nav-dots" aria-label="Category pages">
            <button
              onClick={() => scrollToCategoryPage(0)}
              className={`category-nav-dot ${categoryPage === 0 ? 'active' : ''}`}
              aria-label="View first 4 categories"
            />
            <button
              onClick={() => scrollToCategoryPage(1)}
              className={`category-nav-dot ${categoryPage === 1 ? 'active' : ''}`}
              aria-label="View next 4 categories"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: FEATURED PROJECTS ("OUR LATEST WORK") MATCHING MOCKUP
          ========================================================================= */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFFFFF', color: '#111827', overflow: 'hidden' }}>
        <div className="container-custom">
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              marginBottom: '32px'
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px'
                }}
              >
                FEATURED PROJECTS
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.8vw, 3rem)',
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                Our Latest Work
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="latest-work-filters">
              {['All', 'Residential', 'Commercial', 'Office', 'Retail', 'Hospitality'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setProjectFilter(tab)}
                  className={`filter-pill ${projectFilter === tab ? 'active' : ''}`}
                  style={{
                    backgroundColor: projectFilter === tab ? '#111827' : 'transparent',
                    color: projectFilter === tab ? '#FFFFFF' : '#4B5563',
                    border: 'none',
                    padding: '6px 16px',
                    borderRadius: '9999px',
                    fontSize: '0.82rem',
                    fontWeight: projectFilter === tab ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* View All Projects Link & Nav Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Link
                to="/projects/"
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#111827',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>View All Projects</span>
                <ArrowRight size={14} color="var(--color-gold)" />
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => scrollLatestWork('prev')}
                  aria-label="Previous Projects"
                  className="btn-circle-nav"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => scrollLatestWork('next')}
                  aria-label="Next Projects"
                  className="btn-circle-nav"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Single-Row Horizontally Scrollable Projects Track */}
          <div
            ref={latestWorkTrackRef}
            className="latest-work-track"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => navigate(`/projects/${project.slug}/`)}
                className="latest-work-card group"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(15, 16, 19, 0.95) 0%, rgba(15, 16, 19, 0.3) 50%, transparent 100%)',
                    pointerEvents: 'none'
                  }}
                />

                {/* Bottom Card Content with Arrow button matching mockup */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    zIndex: 2
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.45rem',
                        fontWeight: 600,
                        color: '#FFFFFF',
                        marginBottom: '4px'
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: '#9CA3AF', margin: 0 }}>
                      {(() => {
                        const loc = project.location || '';
                        let target = null;
                        if (loc.includes('Whitefield')) target = { url: '/locations/whitefield/', label: 'Whitefield' };
                        else if (loc.includes('Manyata')) target = { url: '/locations/nagavara/', label: 'Manyata Tech Park' };
                        else if (loc.includes('Bellandur')) target = { url: '/locations/bellandur/', label: 'Bellandur' };
                        else if (loc.includes('Indiranagar')) target = { url: '/locations/indiranagar/', label: 'Indiranagar' };
                        else if (loc.includes('Koramangala')) target = { url: '/locations/koramangala/', label: 'Koramangala' };
                        else if (loc.includes('HSR')) target = { url: '/locations/hsr-layout/', label: 'HSR Layout' };

                        return target ? (
                          <span>
                            <Link
                              to={target.url}
                              onClick={(e) => e.stopPropagation()}
                              style={{ color: 'var(--color-gold-light)', textDecoration: 'underline', textUnderlineOffset: '2px', fontWeight: 500 }}
                            >
                              {target.label}
                            </Link>
                            {loc.replace(target.label, '')}
                          </span>
                        ) : (
                          loc
                        );
                      })()}
                    </p>
                  </div>

                  {/* Circular Arrow Button */}
                  <div className="btn-circle-action">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '72px 0', backgroundColor: '#F7F7F5', color: '#14161A' }}>
        <div className="container-custom">
          <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.18em', color: 'var(--color-gold-dark)', textTransform: 'uppercase' }}>
            PLAN YOUR PROJECT
          </span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.4vw, 2.8rem)', margin: '10px 0 14px' }}>
            Interior Design for Bangalore Homes and Workspaces
          </h2>
          <p style={{ maxWidth: '820px', color: '#4B5563', lineHeight: 1.75, marginBottom: '22px' }}>
            Explore residential, office and commercial services, then review project examples that match your space. Scope, materials, schedule and pricing depend on the property and selected specifications, so prepare a room list, available measurements, photos and priorities before requesting an estimate.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginBottom: '24px' }}>
            <Link to="/services/residential-interiors/" style={{ color: '#765A35', fontWeight: 600 }}>Residential interiors <ArrowRight size={14} /></Link>
            <Link to="/services/commercial-interiors/" style={{ color: '#765A35', fontWeight: 600 }}>Commercial interiors <ArrowRight size={14} /></Link>
            <Link to="/services/office-interiors/" style={{ color: '#765A35', fontWeight: 600 }}>Office interiors <ArrowRight size={14} /></Link>
            <Link to="/services/turnkey-interior-solutions/" style={{ color: '#765A35', fontWeight: 600 }}>Turnkey interiors <ArrowRight size={14} /></Link>
            <Link to="/services/luxury-villa-interiors/" style={{ color: '#765A35', fontWeight: 600 }}>Luxury villa interiors <ArrowRight size={14} /></Link>
          </div>
          <div style={{ maxWidth: '820px', backgroundColor: '#FFFFFF', border: '1px solid #E7E1D6', borderLeft: '4px solid var(--color-gold)', borderRadius: '8px', padding: '22px 24px', marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: '0 0 8px', color: '#14161A' }}>
              Modern Indian &amp; Indian Contemporary Interior Design
            </h3>
            <p style={{ color: '#4B5563', lineHeight: 1.75, margin: '0 0 14px' }}>
              Want a home that feels Indian without looking heavy or themed? Our modern Indian interiors pair a calm, contemporary layout with a few well-placed Indian elements such as jaali screens, cane, brass, carved wood, stone and handloom textiles, plus pooja units planned for Bangalore apartments.
            </p>
            <Link to="/services/modern-indian-interior-design/" style={{ color: '#765A35', fontWeight: 700 }}>
              Explore modern Indian interior design in Bangalore <ArrowRight size={14} />
            </Link>
          </div>
          <p style={{ maxWidth: '820px', color: '#4B5563', lineHeight: 1.75 }}>
            Compare estimates using the same written scope, including inclusions, exclusions, materials, installation and taxes. Explore our <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: '#765A35', fontWeight: 600 }}>2 BHK flat cost guide</Link>, <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: '#765A35', fontWeight: 600 }}>3 BHK apartment cost breakdown</Link>, or the overarching <Link to="/blog/interior-design-cost-in-bangalore-guide/" style={{ color: '#765A35', fontWeight: 600 }}>Bangalore cost-planning guide</Link>. You can also <Link to="/projects/" style={{ color: '#765A35', fontWeight: 600 }}>browse project examples</Link> or <Link to="/contact/" style={{ color: '#765A35', fontWeight: 600 }}>contact IDC</Link> to discuss your requirements.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ABOUT INDIAN DECOR COMPANY MATCHING MOCKUP
          ========================================================================= */}
      <section style={{ padding: '90px 0', backgroundColor: '#FBFBFA', color: '#14161A' }}>
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '56px',
              alignItems: 'center'
            }}
          >
            {/* Left Image with Floating Experience Badge */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  height: '460px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-medium)'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                  alt="IDC Luxury Interior Design Atelier Bangalore"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Dark Badge: 15+ Years of Experience */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  right: '-15px',
                  backgroundColor: '#121418',
                  color: '#FFFFFF',
                  padding: '20px 24px',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border-gold)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                  maxWidth: '200px'
                }}
              >
                <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-gold)' }}>
                  Since 2011
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1 }}>
                  15+
                </div>
                <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '2px' }}>
                  Years of Experience
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--color-gold-dark)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                ABOUT INDIAN DECOR COMPANY
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.4vw, 2.9rem)',
                  fontWeight: 600,
                  color: '#14161A',
                  lineHeight: 1.2,
                  marginBottom: '20px'
                }}
              >
                Designing Spaces <br />
                For A Better Tomorrow
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#4B5563', lineHeight: 1.7, marginBottom: '32px' }}>
                Indian Decor Company (IDC) is a <Link to="/services/turnkey-interior-solutions/" style={{ color: '#1F2937', fontWeight: 600, textDecoration: 'underline' }}>full-service interior design and execution company</Link> delivering innovative, stylish and functional spaces for residential, commercial and hospitality projects. Based in Bangalore, we merge architectural planning with <Link to="/furniture-manufacturer/" style={{ color: '#1F2937', fontWeight: 600, textDecoration: 'underline' }}>bespoke in-house furniture manufacturing</Link> and certified <Link to="/materials/" style={{ color: '#1F2937', fontWeight: 600, textDecoration: 'underline' }}>IS:710 &amp; BWR material standards</Link>.
              </p>

              {/* 4 Feature Points in 2x2 Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '20px',
                  marginBottom: '36px'
                }}
              >
                {[
                  { text: 'End-to-End Project Execution', link: '/services/turnkey-interior-solutions/' },
                  { text: 'Premium Quality Materials', link: '/materials/' },
                  { text: 'Customized Design Solutions', link: '/services/custom-furniture/' },
                  { text: 'On-Time Turnkey Delivery', link: '/services/modular-furniture/' }
                ].map((feat, idx) => (
                  <Link key={idx} to={feat.link} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(197, 168, 128, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-gold-dark)',
                        flexShrink: 0
                      }}
                    >
                      <CheckCircle2 size={16} />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1F2937' }}>{feat.text}</span>
                  </Link>
                ))}
              </div>

              <Link
                to="/about/"
                className="btn-primary"
                style={{
                  backgroundColor: '#121418',
                  color: '#FFFFFF',
                  padding: '11px 26px'
                }}
              >
                <span>More About Us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: OUR PROCESS ("FROM VISION TO REALITY") MATCHING MOCKUP
          ========================================================================= */}
      <section style={{ backgroundColor: '#0F1013' }}>
        <div className="container-custom" style={{ padding: '0 24px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            {/* Left Block (Dark Charcoal) */}
            <div
              style={{
                backgroundColor: '#14161C',
                padding: '56px 44px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}
              >
                OUR PROCESS
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                  marginBottom: '16px'
                }}
              >
                From Vision <br />
                to Reality
              </h2>
              <p style={{ fontSize: '0.88rem', color: '#9CA3AF', lineHeight: 1.6, marginBottom: '28px' }}>
                A simple and transparent process to bring your dream space to life.
              </p>
              <Link
                to="/services/turnkey-interior-solutions/"
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--color-gold)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>How We Work (Turnkey Process)</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Right Block (White Background with Timeline Steps) */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                color: '#14161A',
                padding: '56px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                  gap: '20px',
                  alignItems: 'flex-start'
                }}
              >
                {[
                  { step: '01', title: 'Consultation', desc: 'Understand your requirements', link: '/contact/' },
                  { step: '02', title: 'Design & Planning', desc: 'Detailed 2D & 3D space planning', link: '/services/residential-interiors/' },
                  { step: '03', title: 'Material Selection', desc: 'Curate IS:710 ply & finishes', link: '/materials/' },
                  { step: '04', title: 'Execution', desc: 'Precision CNC factory joinery', link: '/furniture-manufacturer/' },
                  { step: '05', title: 'Handover', desc: 'Turnkey handover with 10-yr warranty', link: '/services/turnkey-interior-solutions/' }
                ].map((item, idx) => (
                  <Link key={idx} to={item.link} style={{ textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    {/* Circle Step Number */}
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: '#F3F4F6',
                        border: '1px solid #E5E7EB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px auto',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#111827',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      {item.step}
                    </div>
                    <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#111827', marginBottom: '4px' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.72rem', color: '#6B7280', lineHeight: 1.4 }}>
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: BEFORE & AFTER ("TRANSFORMING SPACES") MATCHING MOCKUP
          ========================================================================= */}
      <section style={{ padding: '90px 0', backgroundColor: '#FFFFFF', color: '#111827' }}>
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative */}
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                BEFORE & AFTER
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.4vw, 2.9rem)',
                  fontWeight: 600,
                  color: '#111827',
                  lineHeight: 1.2,
                  marginBottom: '16px'
                }}
              >
                Transforming Spaces
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#4B5563', lineHeight: 1.65, marginBottom: '28px' }}>
                See how we convert ordinary spaces into extraordinary experiences. Explore dramatic transformations from bare concrete shells into fully curated, <Link to="/services/turnkey-interior-solutions/" style={{ color: '#111827', fontWeight: 600, textDecoration: 'underline' }}>turnkey architectural sanctuaries</Link> and complete <Link to="/services/home-renovation/" style={{ color: '#111827', fontWeight: 600, textDecoration: 'underline' }}>home renovations</Link>.
              </p>
              <Link
                to="/projects/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 24px',
                  borderRadius: '9999px',
                  border: '1px solid #111827',
                  color: '#111827',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#111827';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#111827';
                }}
              >
                <span>View More Transformations</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Right Interactive Slider */}
            <div>
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80"
                afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                beforeLabel="Before"
                afterLabel="After"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: TESTIMONIALS ("WHAT OUR CLIENTS SAY") MATCHING MOCKUP
          ========================================================================= */}
      <section style={{ padding: '90px 0', backgroundColor: '#F8F9FA', color: '#111827' }}>
        <div className="container-custom">
          {/* Header Row with Navigation Arrows */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: '40px'
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px'
                }}
              >
                TESTIMONIALS
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.4vw, 2.8rem)',
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                What Our Clients Say
              </h2>
            </div>

            {/* Next / Prev Buttons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                aria-label="Previous Testimonial"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setTestimonialIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                aria-label="Next Testimonial"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  color: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 3 Review Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#14161A',
                  padding: '32px 28px',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow-medium)'
                }}
              >
                <p style={{ fontSize: '0.92rem', color: '#374151', lineHeight: 1.65, marginBottom: '24px', fontStyle: 'normal' }}>
                  "{t.quote}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F3F4F6', paddingTop: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={t.avatar}
                      alt={t.author}
                      style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827', margin: 0 }}>
                        {t.author}
                      </h4>
                      <span style={{ fontSize: '0.74rem', color: '#6B7280' }}>{t.role}</span>
                      {t.serviceLink && (
                        <div style={{ marginTop: '3px' }}>
                          <Link to={t.serviceLink} style={{ fontSize: '0.72rem', color: 'var(--color-gold-dark)', textDecoration: 'none', fontWeight: 600 }}>
                            {t.serviceLabel} &rarr;
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 5 Gold Stars */}
                  <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#F59E0B" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      {/* =========================================================================
          SECTION 7.5: WHY CHOOSE IDC (DIFFERENTIATION COMPARISON MATRIX)
          ========================================================================= */}
      <section
        id="why-idc"
        style={{
          padding: '90px 0',
          backgroundColor: '#111317',
          color: '#FFFFFF',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          position: 'relative'
        }}
      >
        <div className="container-custom">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 50px' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px'
              }}
            >
              THE IDC ADVANTAGE
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 3.4vw, 2.8rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '16px'
              }}
            >
              Why Indian Decor Company Stands Apart
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#9CA3AF', lineHeight: 1.6 }}>
              Compare our direct factory manufacturing, transparent itemized BOQ, and dedicated Bangalore site supervision against conventional unorganized contractors and startup design portals.
            </p>
          </div>

          {/* Comparison Table / Grid (Responsive Desktop & Mobile) */}
          <div
            style={{
              overflowX: 'auto',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              backgroundColor: '#161922',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}
          >
            <table style={{ width: '100%', minWidth: '700px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', backgroundColor: '#1A1E29' }}>
                  <th style={{ padding: '20px 24px', fontSize: '0.82rem', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', width: '25%' }}>
                    Comparison Metric
                  </th>
                  <th style={{ padding: '20px 24px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-gold)', backgroundColor: 'rgba(197, 168, 128, 0.1)', borderLeft: '1px solid rgba(197, 168, 128, 0.25)', borderRight: '1px solid rgba(197, 168, 128, 0.25)', width: '33%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Sparkles size={16} color="var(--color-gold)" />
                      <span>Indian Decor Company</span>
                    </div>
                  </th>
                  <th style={{ padding: '20px 24px', fontSize: '0.82rem', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', width: '21%' }}>
                    Local Contractors
                  </th>
                  <th style={{ padding: '20px 24px', fontSize: '0.82rem', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', width: '21%' }}>
                    Design Aggregators
                  </th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '0.88rem', color: '#D1D5DB' }}>
                {[
                  {
                    feature: 'Manufacturing & Joinery',
                    idc: (
                      <span>
                        In-house{' '}
                        <Link to="/furniture-manufacturer/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          Bangalore workshop
                        </Link>{' '}
                        with German CNC cutting &amp; PUR edge-banding for{' '}
                        <Link to="/services/modular-furniture/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          modular furniture
                        </Link>
                        .
                      </span>
                    ),
                    local: 'Manual on-site carpentry with hand saws; uneven edges and toxic dust in your flat.',
                    aggregator: 'Outsourced to lowest-bidding third-party workshops with variable quality control.'
                  },
                  {
                    feature: 'Material Grade Guarantee',
                    idc: (
                      <span>
                        100% genuine{' '}
                        <Link to="/materials/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          IS:710 Marine Grade &amp; BWR plywood
                        </Link>{' '}
                        with factory brand-stamped certification.
                      </span>
                    ),
                    local: 'Unverified commercial ply mixed with MDF without written quality certificates.',
                    aggregator: 'Standard packages frequently utilize particle board or low-density engineered wood.'
                  },
                  {
                    feature: 'Pricing & Cost Model',
                    idc: (
                      <span>
                        Factory-direct itemized BOQ with 0% middleman markup. See our{' '}
                        <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          2BHK
                        </Link>{' '}
                        &amp;{' '}
                        <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          3BHK cost guides
                        </Link>
                        .
                      </span>
                    ),
                    local: 'Vague lump-sum estimates leading to continuous mid-project cost escalations.',
                    aggregator: '25%–35% platform overhead and marketing acquisition commissions embedded in quotes.'
                  },
                  {
                    feature: 'Execution & Handover',
                    idc: (
                      <span>
                        Scheduled 45-day{' '}
                        <Link to="/services/turnkey-interior-solutions/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          turnkey interior delivery
                        </Link>{' '}
                        with milestone-linked tracking and dedicated site engineer.
                      </span>
                    ),
                    local: 'Frequent labor absenteeism; 2-month schedules frequently stretch to 6+ months.',
                    aggregator: 'High project manager turnover; site visits delegated to junior contract supervisors.'
                  },
                  {
                    feature: 'Hardware & Warranty',
                    idc: (
                      <span>
                        Original Blum, Hettich &amp; Hafele fittings with up to 10-year structural warranty on{' '}
                        <Link to="/services/modular-kitchen/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          modular kitchens
                        </Link>{' '}
                        &amp;{' '}
                        <Link to="/services/wardrobe-design/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          wardrobes
                        </Link>
                        .
                      </span>
                    ),
                    local: 'Duplicate or local hardware with zero written warranty or post-handover support.',
                    aggregator: 'Restrictive warranty clauses with lengthy ticket resolution and dispute cycles.'
                  }
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: idx === 4 ? 'none' : '1px solid rgba(255, 255, 255, 0.06)',
                      backgroundColor: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)'
                    }}
                  >
                    <td style={{ padding: '18px 24px', fontWeight: 600, color: '#FFFFFF', verticalAlign: 'top' }}>
                      {row.feature}
                    </td>
                    <td
                      style={{
                        padding: '18px 24px',
                        backgroundColor: 'rgba(197, 168, 128, 0.06)',
                        borderLeft: '1px solid rgba(197, 168, 128, 0.25)',
                        borderRight: '1px solid rgba(197, 168, 128, 0.25)',
                        verticalAlign: 'top'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ color: '#F3F4F6', lineHeight: 1.5 }}>{row.idc}</span>
                      </div>
                    </td>
                    <td style={{ padding: '18px 24px', color: '#9CA3AF', verticalAlign: 'top' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <XCircle size={16} color="#EF4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ lineHeight: 1.5 }}>{row.local}</span>
                      </div>
                    </td>
                    <td style={{ padding: '18px 24px', color: '#9CA3AF', verticalAlign: 'top' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <XCircle size={16} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ lineHeight: 1.5 }}>{row.aggregator}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '14px',
              marginTop: '32px',
              padding: '16px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              fontSize: '0.85rem',
              color: '#9CA3AF'
            }}
          >
            <span style={{ fontWeight: 600, color: '#FFFFFF' }}>Explore Core Benchmarks:</span>
            <Link to="/materials/" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 500 }}>
              Material Standards &rarr;
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <Link to="/blog/interior-design-cost-in-bangalore-guide/" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 500 }}>
              Bangalore Cost Guide &rarr;
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <Link to="/furniture-manufacturer/" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 500 }}>
              Woodworking Atelier &rarr;
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <Link to="/services/residential-interiors/" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 500 }}>
              Residential Interiors &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7.6: BUYER'S GUIDE ("HOW TO CHOOSE THE BEST INTERIOR DESIGNER IN BANGALORE")
          ========================================================================= */}
      <section
        id="buyers-guide"
        style={{
          padding: '90px 0',
          backgroundColor: '#16181F',
          color: '#FFFFFF',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)'
        }}
      >
        <div className="container-custom">
          <div style={{ maxWidth: '800px', marginBottom: '45px' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px'
              }}
            >
              2026 HOMEOWNER’S GUIDE
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 3.4vw, 2.8rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                marginBottom: '16px'
              }}
            >
              How to Choose the Best Interior Designer in Bangalore
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#9CA3AF', lineHeight: 1.6 }}>
              Navigating interior proposals for{' '}
              <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                2BHK flats
              </Link>
              ,{' '}
              <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                3BHK apartments
              </Link>
              , or{' '}
              <Link to="/services/luxury-villa-interiors/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                luxury villas
              </Link>{' '}
              in Bangalore requires evaluating manufacturing capabilities, material grades, and society compliance:
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              marginBottom: '40px'
            }}
          >
            {[
              {
                num: '01',
                title: 'Demand an Itemized Bill of Quantities (BOQ)',
                desc: (
                  <span>
                    Avoid broad &quot;per square foot&quot; pricing models. A transparent BOQ itemizes board core thickness (18mm carcass vs 16mm), inner laminate grade (0.8mm vs 1mm), and hardware models. Explore our dedicated{' '}
                    <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      2 BHK
                    </Link>{' '}
                    and{' '}
                    <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      3 BHK budget guides
                    </Link>
                    .
                  </span>
                ),
                link: '/blog/interior-design-cost-in-bangalore-guide/',
                linkText: 'Read Full Bangalore Cost Guide'
              },
              {
                num: '02',
                title: 'Select Climate-Calibrated Materials',
                desc: (
                  <span>
                    Bangalore’s seasonal humidity shifts demand IS:710 Marine Plywood for{' '}
                    <Link to="/services/modular-kitchen/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      modular kitchens
                    </Link>{' '}
                    and vanities, with Boiling Water Resistant (BWR) ply for{' '}
                    <Link to="/services/wardrobe-design/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      bedroom wardrobes
                    </Link>
                    . Never accept raw particle board near plumbing lines.
                  </span>
                ),
                link: '/materials/',
                linkText: 'Explore Material Standards'
              },
              {
                num: '03',
                title: 'Verify Factory Edge-Banding vs Hand Work',
                desc: (
                  <span>
                    Factory-pressed edges using high-temperature hot-melt PUR glue hermetically seal boards against moisture and peeling. On-site rubber adhesive fails within 2–3 years. Discover our{' '}
                    <Link to="/services/modular-furniture/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      modular furniture
                    </Link>{' '}
                    and{' '}
                    <Link to="/services/custom-furniture/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                      custom furniture fabrication
                    </Link>
                    .
                  </span>
                ),
                link: '/furniture-manufacturer/',
                linkText: 'Inspect Factory Joinery'
              },
              {
                num: '04',
                title: 'Ensure Gated Community Protocol Compliance',
                desc: (
                  <span>
                    Bangalore societies in{' '}
                    <Link to="/locations/whitefield/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Whitefield</Link>,{' '}
                    <Link to="/locations/sarjapur-road/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Sarjapur Road</Link>, and{' '}
                    <Link to="/locations/hebbal/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Hebbal</Link>{' '}
                    enforce strict 10 AM–6 PM work rules. Pre-manufacturing off-site ensures our{' '}
                    <Link to="/services/residential-interiors/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>residential</Link> &amp;{' '}
                    <Link to="/services/turnkey-interior-solutions/" style={{ color: 'var(--color-gold)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>turnkey installations</Link>{' '}
                    finish on-site in 10–14 days.
                  </span>
                ),
                link: '/locations/',
                linkText: 'View All Bangalore Locations'
              }
            ].map((card, idx) => (
              <div
                key={idx}
                style={{
                  padding: '28px',
                  backgroundColor: '#1C1F28',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.8rem',
                      fontWeight: 700,
                      color: 'var(--color-gold)',
                      display: 'block',
                      marginBottom: '12px'
                    }}
                  >
                    {card.num}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '10px' }}>
                    {card.title}
                  </h3>
                  <div style={{ fontSize: '0.88rem', color: '#9CA3AF', lineHeight: 1.6, marginBottom: '20px' }}>
                    {card.desc}
                  </div>
                </div>
                <Link
                  to={card.link}
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--color-gold)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>{card.linkText}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '24px',
              backgroundColor: '#1C1F28',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>
                Planning your home interior scope in Bangalore?
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#9CA3AF', margin: 0 }}>
                Explore comprehensive pricing guides for{' '}
                <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>
                  2 BHK flats
                </Link>
                ,{' '}
                <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>
                  3 BHK apartments
                </Link>
                , and{' '}
                <Link to="/services/luxury-villa-interiors/" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>
                  luxury villas
                </Link>
                .
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to="/blog/interior-design-cost-in-bangalore-guide/"
                className="btn-gold"
                style={{
                  fontSize: '0.82rem',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>Read Full Cost Guide</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/materials/"
                style={{
                  fontSize: '0.82rem',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)'
                }}
              >
                <span>Material Benchmark</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: PRE-FOOTER CTA BANNER MATCHING MOCKUP
          ========================================================================= */}
      <section
        style={{
          position: 'relative',
          padding: '70px 0',
          backgroundColor: '#16181D',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18
          }}
        />
        <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  marginBottom: '8px'
                }}
              >
                Let's Create Your Dream Space Together
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#D1D5DB', marginBottom: '14px' }}>
                Get a free consultation and expert advice for your next project.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '0.8rem', color: '#9CA3AF' }}>
                <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>Quick Research:</span>
                <Link to="/blog/2bhk-interior-design-cost-in-bangalore/" style={{ color: '#E5E7EB', textDecoration: 'underline' }}>2 BHK Costs</Link>
                <span>•</span>
                <Link to="/blog/3bhk-interior-design-cost-in-bangalore/" style={{ color: '#E5E7EB', textDecoration: 'underline' }}>3 BHK Costs</Link>
                <span>•</span>
                <Link to="/materials/" style={{ color: '#E5E7EB', textDecoration: 'underline' }}>Material Standards</Link>
                <span>•</span>
                <Link to="/locations/" style={{ color: '#E5E7EB', textDecoration: 'underline' }}>13 Bangalore Locations</Link>
              </div>
            </div>

            <button
              onClick={() => openConsultation('Home Consultation Banner')}
              className="btn-primary"
              style={{ padding: '13px 30px', fontSize: '0.88rem' }}
            >
              <span>Book a Free Consultation</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setShowVideoModal(false)}
        >
          <div
            style={{
              maxWidth: '800px',
              width: '100%',
              backgroundColor: '#14161C',
              borderRadius: '16px',
              overflow: 'hidden',
              padding: '28px',
              textAlign: 'center',
              border: '1px solid rgba(197, 168, 128, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '16px' }}>
              IDC Turnkey Interior & Craftsmanship Showcase
            </h3>
            <div
              style={{
                position: 'relative',
                paddingTop: '56.25%',
                borderRadius: '12px',
                overflow: 'hidden',
                backgroundColor: '#000000',
                marginBottom: '20px'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                alt="IDC Video Reel Preview"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-gold)',
                    color: '#0E0F12',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Play size={24} fill="#0E0F12" />
                </div>
              </div>
            </div>
            <button onClick={() => setShowVideoModal(false)} className="btn-secondary">
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
