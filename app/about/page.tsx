import type { Metadata } from 'next'
import Link from 'next/link'
import ICAFrameworkSection from '../components/ICAFrameworkSection'

export const metadata: Metadata = {
  title: 'About DIAMON — Leadership Communication for the AI Era',
  description:
    'DIAMON develops the communication and presentation capability of leaders and helps turn expertise and thinking into visible, impactful communication.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0d0c0c',
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Kopf_des_Aristoteles_1.jpg"
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            display: 'block',
            filter: 'brightness(0.35) saturate(0.5)',
          }}
        />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(86,86,214,0.55) 0%, rgba(17,16,16,0.35) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Content */}
        <div
          className="px-6 pb-20 pt-40"
          style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}
        >
          <p
            className="text-xs tracking-[0.35em] uppercase mb-12"
            style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)' }}
          >
            Behind the name
          </p>

          {/* DIAMON large */}
          <h1
            className="font-light mb-12"
            style={{
              fontFamily: 'var(--font-heading)',
              color: '#fff',
              fontSize: 'clamp(4rem, 11vw, 10rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
            }}
          >
            DIAMON
          </h1>

          {/* Greek etymology grid */}
          <div
            className="grid grid-cols-2 mb-12"
            style={{
              maxWidth: '480px',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              paddingTop: '28px',
              gap: '0',
            }}
          >
            <div className="flex flex-col gap-1 pr-8" style={{ borderRight: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', fontWeight: 300, fontStyle: 'italic' }}>διά</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>dia</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginTop: '6px' }}>through, by means of</span>
            </div>
            <div className="flex flex-col gap-1 pl-8">
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#fff', fontWeight: 300, fontStyle: 'italic' }}>μόνος</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>monos</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginTop: '6px' }}>one, the individual</span>
            </div>
          </div>

          {/* Philosophical conclusion */}
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.4,
              maxWidth: '520px',
              marginBottom: '16px',
            }}
          >
            The human capacity for impact.
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.75,
              maxWidth: '500px',
            }}
          >
            DIAMON takes its name from Greek roots. Behind it lies the idea that leadership,
            interaction and change all happen through the individual.
          </p>
        </div>
      </section>

      {/* DIAMON philosophy */}
      <section className="px-6 py-20" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p
              className="text-xs tracking-[0.3em] uppercase mb-6"
              style={{ color: 'var(--color-subtle)', fontFamily: 'var(--font-body)' }}
            >
              The DIAMON philosophy
            </p>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', lineHeight: 1.2 }}
            >
              Leadership communication is{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--color-blue)' }}>a central part of organisational performance.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-5 md:pt-10" style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.8 }}>
            <p>DIAMON was born from a simple observation: many leaders are considerably more capable than their communication suggests.</p>
            <p>When we talk about leading change, growth or organisational renewal, the conversation ultimately comes back to the individual. To the leader&apos;s ability to make things understandable, to create meaning and to build a shared direction in a way that generates trust.</p>
            <p>The challenge for a leader is rarely a lack of competence. The more interesting question is how well they are able to draw on their own thinking, personality and capacity for interaction in different situations, including when the pressure is on.</p>
            <p>We believe that impactful leadership communication does not come from performing perfectly, but from the ability to be present, think clearly and act from one&apos;s own character. The more demanding and public the leader&apos;s role, the more important it is that the person does not disappear behind it.</p>
            <p>As technology changes how we process information, communicate and work, the importance of these human capabilities grows further.</p>
            <p>At DIAMON, we develop the leader&apos;s ability to understand their own way of operating, to build impactful communication and to maintain their capacity to perform across different communication environments and interaction situations. The goal is for the leader&apos;s expertise, thinking and character to come through in a way that helps others understand, commit and act.</p>
            <p>Technology evolves fast. So should we.</p>
          </div>
        </div>
      </section>

      {/* Divider */}

      {/* Four themes */}
      <section className="px-6 py-20" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-5"
          style={{ color: 'var(--color-subtle)', fontFamily: 'var(--font-body)' }}
        >
          Our starting points
        </p>
        <h2
          className="font-light mb-12"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', lineHeight: 1.1, color: 'var(--color-text)' }}
        >
          Human capability{' '}
          <span style={{ fontStyle: 'italic', color: 'var(--color-blue)' }}>as competitive advantage.</span>
        </h2>
        <div style={{ border: '1px solid var(--color-border)' }}>
        <div className="grid md:grid-cols-2" style={{ gap: '1px', backgroundColor: 'var(--color-border)' }}>
          {[
            {
              number: '01',
              title: 'Leadership communication as a strategic competitive advantage',
              body: 'A leader\'s ability to communicate, influence and build trust is a core part of organisational performance. Expertise and strategic thinking create value when they are communicated clearly, build shared understanding and guide action.',
              icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/><circle cx="14" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/><line x1="14" y1="4" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="20" x2="14" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="4" y1="14" x2="8" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="20" y1="14" x2="24" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="16" y1="12" x2="19" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>),
            },
            {
              number: '02',
              title: 'The Human Edge in the AI Era',
              body: 'AI and digital transformation are changing how we produce information, communicate and work. At the same time, personal interaction, presence and the ability to connect with people remain central to leadership. Effective communication requires clarity, situational awareness and the ability to build a genuine connection with the audience, across in-person, digital and hybrid environments.',
              icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4C9.03 4 5 8.03 5 13c0 2.5 1.02 4.77 2.66 6.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M14 4c4.97 0 9 4.03 9 9 0 2.5-1.02 4.77-2.66 6.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M9 13c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.38-.56 2.63-1.46 3.54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M11.5 13c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5c0 .69-.28 1.31-.73 1.77" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M14 15.5v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 20.5c1.5 1.5 3.5 2.5 7 2.5s5.5-1 7-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>),
            },
            {
              number: '03',
              title: 'From expertise to impact',
              body: 'DIAMON\'s starting point is the observation that a leader\'s or expert\'s capabilities and potential do not always come through fully in how they communicate. We develop the communication effectiveness of leaders and experts, so their thinking, expertise and professional identity are expressed more clearly and with greater impact in the leadership and interaction situations that matter.',
              icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2" y1="14" x2="5" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="5" y1="14" x2="8" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="8" y1="8" x2="11" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="11" y1="20" x2="14" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="14" y1="11" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="17" y1="17" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="20" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>),
            },
            {
              number: '04',
              title: 'Purposeful, practice-based development',
              body: 'DIAMON\'s programmes are built around the client\'s real communication situations and business objectives. The ICA Framework™ combines the communicator\'s identity, the architecture of the message, and practical action into a systematic development continuum. The goal is to strengthen communicative effectiveness in ways that support individual impact and organisational success.',
              icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="14,3 24,10 24,18 14,25 4,18 4,10" stroke="currentColor" strokeWidth="1.5" fill="none"/><polygon points="14,8 20,12 20,16 14,20 8,16 8,12" stroke="currentColor" strokeWidth="1.5" fill="none"/><polygon points="14,13 17,15 14,17 11,15" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>),
            },
          ].map(({ number, title, body, icon }) => (
            <div
              key={number}
              className="p-8 flex flex-col gap-4"
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              <span style={{ color: 'var(--color-blue)', display: 'block', marginBottom: '2px' }}>{icon}</span>
              <span
                className="text-xs tracking-widest"
                style={{ color: 'var(--color-blue)', fontFamily: 'var(--font-body)' }}
              >
                {number}
              </span>
              <h3
                className="text-xl font-light"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', lineHeight: 1.25 }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Divider */}

      {/* Founder */}
      <section className="px-6 py-24" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-16"
          style={{ color: 'var(--color-subtle)', fontFamily: 'var(--font-body)' }}
        >
          The founder
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/leo-sjoman.jpg"
              alt="Leo Sjöman, Founder, DIAMON Finland"
              style={{
                width: '100%',
                aspectRatio: '3/4',
                objectFit: 'cover',
                objectPosition: 'center 75%',
                display: 'block',
              }}
            />
            <div className="mt-4 flex flex-col gap-1">
              <span
                className="text-sm font-light"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', fontSize: '1.1rem' }}
              >
                Leo Sjöman
              </span>
              <span
                className="text-xs tracking-wide"
                style={{ color: 'var(--color-subtle)', fontFamily: 'var(--font-body)' }}
              >
                Leadership Communication and Presentation Coach, DIAMON Finland
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <h2
              className="text-3xl md:text-4xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', lineHeight: 1.2 }}
            >
              Behind the framework
            </h2>
            <div
              className="flex flex-col gap-5 text-sm leading-relaxed"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              <p>
                Leo Sjöman is the Founder of DIAMON Finland, a leadership communication and presentation coach, and the developer of the DIAMON ICA Framework™. He works with executives and organisations.
              </p>
              <p>
                Over twenty years of experience as a professional actor in film, television and theatre has built a deep, practical understanding of human behaviour, interaction, storytelling and performance under pressure.
              </p>
              <p>
                In leadership communication coaching, Leo combines strategic work with the practice culture familiar from acting: situations are simulated, one&apos;s own behaviour is observed, and new ways of operating are rehearsed in practice.
              </p>
              <p>
                The meeting of different industries and areas of expertise gives rise to DIAMON&apos;s approach to developing leadership communication.
              </p>
              <p>
                An insight earns its value in how it shows in the next encounter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}

      {/* ICA Framework */}
      <ICAFrameworkSection lang="en" />

      {/* Divider */}

      {/* CTA */}
      <section
        className="px-6 py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        <h2
          className="text-2xl md:text-3xl font-light"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', maxWidth: '560px', lineHeight: 1.3 }}
        >
          Ready to build communication capability that operates at the level of your leadership?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link href="/contact" className="btn-primary">Get in touch</Link>
          <Link href="/framework" className="btn-outline">Explore the framework</Link>
        </div>
      </section>
    </>
  )
}
