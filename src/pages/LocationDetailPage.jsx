import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, MapPin, Building, ShieldCheck, CheckCircle2, Phone } from 'lucide-react';
import { bangaloreLocations } from '../data/locationsData';
import { projectsData } from '../data/projectsData';
import { useLead } from '../context/LeadContext';
import { MetaTags } from '../components/seo/MetaTags';
import { SchemaJsonLd } from '../components/seo/SchemaJsonLd';

export const LocationDetailPage = () => {
  const { slug } = useParams();
  const { openConsultation } = useLead();

  const location = bangaloreLocations.find(l => l.slug === slug) || bangaloreLocations[0];
  const highlightProject = location.highlightProjectSlug ? projectsData.find(p => p.slug === location.highlightProjectSlug) : null;
  const nearbyProjects = (location.nearbyProjectSlugs || []).map(s => projectsData.find(p => p.slug === s)).filter(Boolean);
  const nearbyLocations = (location.nearbyLocationSlugs || []).map(s => bangaloreLocations.find(l => l.slug === s)).filter(Boolean);

  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      <MetaTags
        title={location.metaTitle || `Interior Designers in ${location.name.split(",")[0]}, Bangalore | IDC`}
        description={location.metaDescription || location.description}
        canonical={`https://indiandecorcompany.in/locations/${location.slug}/`}
        ogImage={location.heroImage}
      />
      <SchemaJsonLd type="FAQPage" data={{ faqs: location.faqs }} />
      <SchemaJsonLd
        type="BreadcrumbList"
        data={[
          { name: "Home", url: "https://indiandecorcompany.in/" },
          { name: "Locations", url: "https://indiandecorcompany.in/locations/" },
          { name: location.name, url: `https://indiandecorcompany.in/locations/${location.slug}/` }
        ]}
      />

      {/* =========================================================================
          SECTION 1: HERO BANNER (CINEMATIC LUXURY IMAGE BANNER)
          ========================================================================= */}
      <section style={{ position: 'relative', height: '480px', overflow: 'hidden' }}>
        <img src={location.heroImage} alt={location.headline} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0F1013 0%, rgba(15,16,19,0.55) 60%, rgba(15,16,19,0.8) 100%)' }} />

        <div className="container-custom" style={{ position: 'absolute', bottom: '48px', left: 0, right: 0, zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            <MapPin size={14} />
            <span>BANGALORE SERVICE AREA</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.15, marginBottom: '14px', textShadow: '0 2px 20px rgba(0, 0, 0, 0.6)' }}>
            {location.headline}
          </h1>
          <p style={{ fontSize: '1rem', color: '#D1D5DB', maxWidth: '680px', lineHeight: 1.6 }}>
            {location.description}
          </p>
        </div>
      </section>

      {location.localCta && (
        <section aria-labelledby="local-cta-heading" style={{ backgroundColor: '#15161A', borderTop: '1px solid rgba(197,160,89,0.35)', borderBottom: '1px solid rgba(197,160,89,0.35)', padding: '44px 0' }}>
          <div className="container-custom" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '28px' }}>
            <div style={{ flex: '1 1 460px' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700 }}>{location.localCta.eyebrow}</span>
              <h2 id="local-cta-heading" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', color: '#FFFFFF', margin: '8px 0 12px 0', fontWeight: 600 }}>{location.localCta.heading}</h2>
              <p style={{ fontSize: '0.95rem', color: '#D1D5DB', lineHeight: 1.6, maxWidth: '640px', marginBottom: '14px' }}>{location.localCta.text}</p>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', listStyle: 'none', padding: 0, margin: 0 }}>
                {location.localCta.points.map((pt) => (
                  <li key={pt} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#E5E7EB' }}>
                    <CheckCircle2 size={15} color="var(--color-gold)" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: '0 1 300px', minWidth: '260px' }}>
              <button onClick={() => openConsultation(`Site Consultation in ${location.name}`)} className="btn-gold" style={{ padding: '14px 20px', fontSize: '0.95rem' }}>
                {location.localCta.buttonLabel}
              </button>
              <a href={`https://wa.me/918050551406?text=${encodeURIComponent(location.localCta.whatsappText)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 20px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.25)', color: '#FFFFFF', fontSize: '0.9rem', textDecoration: 'none' }}>
                <Phone size={15} color="#25D366" /> WhatsApp or call 080505 51406
              </a>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 2: CONTENT GRID (CRISP LUXURY LIGHT AESTHETIC)
          ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', color: '#111827', padding: '80px 0 95px 0' }}>
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '56px',
              alignItems: 'start'
            }}
          >
            {/* Left Column: Local Expertise & Communities */}
            <div style={{ flex: '1 1 60%' }}>
              {/* Direct Local AEO Answer Box */}
              <div style={{ marginBottom: '44px' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                  LOCAL ARCHITECTURAL EXPERTISE
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#111827', margin: '8px 0 16px 0', fontWeight: 600 }}>
                  Interior Design Considerations in {location.name}
                </h2>
                <div
                  style={{
                    backgroundColor: '#F9FAFB',
                    borderLeft: '4px solid var(--color-gold)',
                    border: '1px solid #E5E7EB',
                    borderLeftWidth: '4px',
                    padding: '20px 24px',
                    borderRadius: '0 12px 12px 0',
                    fontSize: '0.96rem',
                    lineHeight: 1.75,
                    color: '#374151',
                    marginBottom: '20px'
                  }}
                >
                  {location.localExpertise}
                </div>
              </div>

              {/* Communities Served */}
              <div style={{ marginBottom: '48px' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                  LOCAL PROJECT PLANNING
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 18px 0', fontWeight: 600 }}>
                  Practical Considerations for Your Property
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  {(location.localConsiderations || location.communitiesServed || []).map((comm, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#F9FAFB', padding: '14px 18px', borderRadius: '10px', border: '1px solid #E5E7EB' }}>
                      <Building size={18} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.88rem', color: '#1F2937', fontWeight: 500 }}>{comm}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Planning Guide */}
              {location.planningGuide?.length > 0 && (
                <div style={{ marginBottom: '48px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                    LOCAL PLANNING GUIDE
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 18px 0', fontWeight: 600 }}>
                    Planning Interiors in {location.name.split(',')[0]}
                  </h3>
                  <div style={{ display: 'grid', gap: '16px' }}>
                    {location.planningGuide.map((g, idx) => (
                      <div key={idx} style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '20px 22px' }}>
                        <h4 style={{ fontSize: '1.05rem', color: '#111827', fontWeight: 600, marginBottom: '8px' }}>{g.heading}</h4>
                        <p style={{ fontSize: '0.9rem', color: '#4B5563', lineHeight: 1.7, marginBottom: '10px' }}>{g.text}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                          {(g.links || []).map((lnk, i) => (
                            <Link key={i} to={lnk.href} style={{ fontSize: '0.84rem', color: '#765A35', fontWeight: 600 }}>{lnk.label} &rarr;</Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Local Service Focus */}
              {location.localServices?.length > 0 && (
                <div style={{ marginBottom: '48px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                    SERVICES FOR {location.name.split(',')[0].toUpperCase()} HOMES
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 18px 0', fontWeight: 600 }}>
                    Interior Services Suited to {location.name.split(',')[0]}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                    {location.localServices.map((svc) => (
                      <Link key={svc.title} to={svc.href} style={{ display: 'block', backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '20px 22px', textDecoration: 'none' }}>
                        <h4 style={{ fontSize: '1rem', color: '#111827', fontWeight: 600, marginBottom: '8px' }}>{svc.title}</h4>
                        <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.65, marginBottom: '10px' }}>{svc.text}</p>
                        <span style={{ fontSize: '0.84rem', color: '#765A35', fontWeight: 600 }}>Learn more &rarr;</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Nearby Projects (outside this locality) */}
              {nearbyProjects.length > 0 && (
                <div style={{ marginBottom: '48px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                    NEARBY PROJECT
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 12px 0', fontWeight: 600 }}>
                    Published IDC Work Near {location.name.split(',')[0]}
                  </h3>
                  {location.nearbyProjectNote && <p style={{ fontSize: '0.88rem', color: '#6B7280', lineHeight: 1.6, marginBottom: '14px' }}>{location.nearbyProjectNote}</p>}
                  {nearbyProjects.map(np => (
                    <Link key={np.slug} to={`/projects/${np.slug}/`} style={{ display: 'flex', gap: '16px', alignItems: 'center', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '14px', textDecoration: 'none', marginBottom: '10px', backgroundColor: '#FFFFFF' }}>
                      <img src={np.image} alt={np.title} style={{ width: '96px', height: '72px', objectFit: 'cover', borderRadius: '8px' }} />
                      <div>
                        <h4 style={{ fontSize: '1rem', color: '#111827', fontWeight: 600 }}>{np.title}</h4>
                        <p style={{ fontSize: '0.82rem', color: '#6B7280' }}>{np.location} • {np.area} • {np.scope}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Featured Project in this Location */}
              {highlightProject && (
                <div style={{ marginBottom: '48px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                    RELATED PROJECT
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 18px 0', fontWeight: 600 }}>
                    Related IDC Project
                  </h3>
                  <Link
                    to={`/projects/${highlightProject.slug}/`}
                    style={{
                      display: 'block',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      textDecoration: 'none',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                  >
                    <div style={{ height: '260px', overflow: 'hidden' }}>
                      <img src={highlightProject.image} alt={highlightProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#111827', marginBottom: '4px', fontWeight: 600 }}>
                          {highlightProject.title}
                        </h4>
                        <p style={{ fontSize: '0.84rem', color: '#6B7280' }}>{highlightProject.location} • {highlightProject.area}{highlightProject.timeline ? ` • ${highlightProject.timeline}` : ''}</p>
                        {highlightProject.scope && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '4px' }}>{highlightProject.scope}</p>}
                      </div>
                      <div className="btn-circle-action">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {nearbyLocations.length > 0 && (
                <div style={{ marginBottom: '48px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: '#111827', marginBottom: '12px', fontWeight: 600 }}>Nearby Service Areas</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {nearbyLocations.map(nl => (
                      <Link key={nl.slug} to={`/locations/${nl.slug}/`} style={{ fontSize: '0.84rem', color: '#1F2937', border: '1px solid #E5E7EB', borderRadius: '999px', padding: '6px 14px', textDecoration: 'none' }}>Interior designers in {nl.name.split(',')[0]}</Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Local FAQs */}
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>
                  FREQUENT QUESTIONS
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111827', margin: '6px 0 18px 0', fontWeight: 600 }}>
                  Frequently Asked Questions — {location.name}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {location.faqs.map((faq, idx) => (
                    <div key={idx} style={{ backgroundColor: '#FFFFFF', padding: '22px 24px', borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 14px rgba(0, 0, 0, 0.02)' }}>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 600, color: '#111827', marginBottom: '8px' }}>{faq.question}</h4>
                      <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.65 }}>{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Card: Location Lead Consultation */}
            <div style={{ minWidth: '320px' }}>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '16px',
                  padding: '34px 28px',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.06)',
                  position: 'sticky',
                  top: '110px'
                }}
              >
                <span style={{ fontSize: '0.72rem', color: 'var(--color-gold)', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
                  {location.name.toUpperCase()} INTERIORS
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', color: '#111827', margin: '8px 0 14px 0', fontWeight: 600 }}>
                  Discuss Your Project in {location.name.split(',')[0]}
                </h3>
                <p style={{ fontSize: '0.86rem', color: '#6B7280', lineHeight: 1.55, marginBottom: '24px' }}>
                  Share your property details and project brief. IDC will confirm whether the requested scope and an on-site assessment are available for your location.
                </p>

                <button
                  onClick={() => openConsultation(`Site Consultation in ${location.name}`)}
                  className="btn-gold"
                  style={{ width: '100%', marginBottom: '12px', padding: '13px' }}
                >
                  Request a Consultation
                </button>

                <a
                  href={`https://wa.me/918050551406?text=Hi%20IDC%20Team%2C%20I%20have%20a%20property%20in%20${encodeURIComponent(location.name)}%20and%20would%20like%20to%20discuss%20interiors.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(37, 211, 102, 0.1)',
                    color: '#065F46',
                    border: '1px solid rgba(37, 211, 102, 0.35)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    textDecoration: 'none'
                  }}
                >
                  <Phone size={15} color="#25D366" />
                  <span>WhatsApp IDC</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: BOTTOM CTA
          ========================================================================= */}
      <section
        style={{
          backgroundColor: '#0F1013',
          color: '#FFFFFF',
          padding: '75px 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div className="container-custom" style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--color-gold)', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>
            START YOUR PROJECT IN {location.name.split(',')[0].toUpperCase()}
          </span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.6vw, 2.7rem)', color: '#FFFFFF', marginBottom: '16px', fontWeight: 600 }}>
            Ready to Begin Your Interior Journey?
          </h2>
          <p style={{ fontSize: '0.96rem', color: '#9CA3AF', lineHeight: 1.65, marginBottom: '28px' }}>
            Share your floor plan, requirements, and timeline. IDC will confirm project fit, consultation options, and the information needed for an estimate.
          </p>
          <button
            onClick={() => openConsultation(`CTA for ${location.name}`)}
            className="btn-gold"
            style={{ padding: '13px 26px', fontSize: '0.9rem' }}
          >
            <span>Book Studio Consultation</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};
