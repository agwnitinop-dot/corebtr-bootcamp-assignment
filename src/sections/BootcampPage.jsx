import { useEffect, useRef, useState } from 'react';
import { chooseNote, differenceCards, mentors, preferSlides } from '../data/bootcamp.js';

const heroImage =
  'https://cdn.dribbble.com/userupload/47126326/file/a48085bc495e7b166b68b527cfcd1c4b.png';

function useReveal(ref, className = 'bfc-visible', threshold = 0.08) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add(className);
          observer.unobserve(node);
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [className, ref, threshold]);
}

function Hero() {
  const [phase, setPhase] = useState('intro');

  useEffect(() => {
    const holdTimer = setTimeout(() => setPhase('hold'), 320);
    const expandTimer = setTimeout(() => setPhase('expand'), 2600);
    return () => [holdTimer, expandTimer].forEach(clearTimeout);
  }, []);

  return (
    <section className={`bch bch--${phase}`} aria-label="Bootcamp Hero">
      <div className="bch__base" />
      <div className="bch__img-wrap">
        <img src={heroImage} alt="Dr. Zainab Vora" className="bch__img" />
        <div className="bch__img-fade bch__img-fade--top" />
        <div className="bch__img-fade bch__img-fade--left" />
        <div className="bch__img-fade bch__img-fade--right" />
        <div className="bch__img-fade bch__img-fade--bottom" />
      </div>
      <div className="bch__intro-name">
        <span className="bch__intro-sub">CoreBTR BOOTCAMP</span>
        <span className="bch__intro-doc">Dr. Zainab Vora</span>
      </div>
      <div className="bch__right">
        <span className="bch__r-by">by</span>
        <span className="bch__r-name">Dr. Zainab Vora</span>
        <span className="bch__r-cta">
          When concepts click <br /> everything changes
        </span>
      </div>
      <div className="bch__right">
        <span className="bch__r-cta2">
          REGISTRATION CLOSED FOR <br /> NEET PG BOOTCAMP
        </span>
      </div>
      <div className="bch__left-title">
        <span className="bch__left-title-text">
          CoreBTR
          <br />
          BOOTCAMP
        </span>
        <span className="bch__r-place">at Vidya Jeevan, Greater Noida</span>
      </div>
      <p className="bch__tagline">Crack the exam. Own the rank.</p>
      <div className="bch__scroll">
        <span />
      </div>
      <div className="bch__mob-top">
        <span className="bch__mob-top-text">CoreBTR</span>
        <span className="bch__mob-top-text">BOOTCAMP</span>
      </div>
      <div className="bch__mob-bottom">
        <span className="bch__mob-bottom-name">Dr. Zainab Vora</span>
        <span className="bch__mob-bottom-sub">at Vidya Jeevan, Greater Noida</span>
        <span className="bch__mob-bottom-cta">When concepts click, everything changes</span>
        <span className="bch__mob-cta">REGISTRATION CLOSED FOR NEET PG BOOTCAMP</span>
      </div>
    </section>
  );
}

function AboutBootcamp() {
  return (
    <div className="bootcamp-container">
      <div className="bootcamp-content">
        <h1>
          Core<span>BTR</span> Bootcamp
        </h1>
        <h3>Learn with Dr. Zainab Vora. Transform with the System.</h3>
        <p>
          This is where concepts finally make sense. Where revision becomes structured and where
          your preparation starts moving in the right direction. <b>At coreBTR Bootcamp, </b> you’re
          not just attending classes, you’re learning directly under<b> Dr. Zainab Vora</b>, with a
          system designed to help you <b>stay consistent, focused, and exam-ready.</b> You don’t just
          study more, you study better. <b>Start Learning Smarter.</b>
        </p>
      </div>
    </div>
  );
}

function Programs() {
  return (
    <>
      <div className="corebtr-programs-container">
        <div className="corebtr-programs-header">
          <h2>
            Core<span>BTR</span> NEET PG T&D Bootcamp at Vidya Jeevan
          </h2>
          <h3>Starts From 28th May till 30th Aug 2026</h3>
          <h3> 3 Months offline Test & Discussion Program </h3>
          <p className="corebtr-programs-lead">
            An intensive, high-impact offline program for serious <b>NEET PG Aspirants.<br /> Designed
            for focused learning,</b> disciplined preparation, and a completely distraction-free
            environment.
          </p>
        </div>
        <div className="corebtr-programs-grid">
          <div className="corebtr-programs-card program1">
            <h3 className="corebtr-programs-title">Program 1</h3>
            <p className="corebtr-programs-subtitle">
              Live Classes + Personal Cubicle with Desktop for CBT / self study
            </p>
            <ul className="corebtr-programs-list">
              <li>Subject wise computer based test followed by live discussion</li>
              <li>Grand Tests (every 15 days) followed by live discussion</li>
              <li>Weekly doubt solving sessions</li>
              <li>Daily Mini Tests on CBT Desktop</li>
              <li>Personal Desktop access for self study</li>
            </ul>
            <div className="corebtr-programs-fees">
              <div className="corebtr-programs-fees-label">
                Fees: <span className="corebtr-programs-fees-amount">Rs 37,000</span>
              </div>
            </div>
            <a href="#" className="corebtr-programs-enroll-btn">
              Registration Closed
            </a>
          </div>
          <div className="corebtr-programs-card program2">
            <h3 className="corebtr-programs-title">Program 2</h3>
            <p className="corebtr-programs-subtitle">
              Relay Classes + Personal Cubicle for self study (No desktop)
            </p>
            <ul className="corebtr-programs-list">
              <li>Subject wise computer based test on Desktop followed by discussion through relay</li>
              <li>GT (every 15 days) followed by discussion through relay</li>
              <li>Weekly doubt solving sessions through relay</li>
              <li>Daily Mini Tests on own device</li>
              <li>
                Personal cubicle space for self study <b>(No desktop)</b>
              </li>
            </ul>
            <div className="corebtr-programs-fees">
              <div className="corebtr-programs-fees-label">
                Fees: <span className="corebtr-programs-fees-amount">Rs 32,000</span>
              </div>
            </div>
            <a href="#" className="corebtr-programs-enroll-btn">
              Registration Closed
            </a>
          </div>
        </div>
        <div className="corebtr-programs-registration-box">
          <h3>Registrations will be on First come-first serve basis</h3>
          <div className="corebtr-programs-registration-time">
            Registration may close anytime without prior notice <br />
            No refund / No transfer after registration
          </div>
        </div>
      </div>
      <div className="corebtr-programs-registration-imp">
        <h3>Important Notice</h3>
        <ul>
          <li>Seats cannot be cancelled or transferred to anyone, including friends.</li>
          <li>Seats cannot be shifted to any online plans.</li>
          <li>Registrations made using someone else’s account will not be accepted.</li>
          <li>Registration will be accepted only your own account and name</li>
        </ul>
      </div>
      <div className="corebtr-programs-schedule">
        <h2>
          Core<span>BTR</span> NEET PG T&D Bootcamp Schedule
        </h2>
        <a href="/neetpg-bootcamp-schedule" className="corebtr-programs-schedule-btn">
          Check Schedule
        </a>
      </div>
    </>
  );
}

function Highlights() {
  return (
    <div className="bootcamp-highlights-sections">
      <section className="bootcamp-highlights">
        <div className="bootcamp-highlights-image">
          <img
            src="https://cdn.dribbble.com/userupload/47178593/file/1bfaa70f0c6507317a6cb8d3c9100c74.png"
            alt="coreBTR BootCamp Class 2026 - Top"
          />
          <p className="bootcamp-highlights-subtitle-top">
            Learn The BTR Way :{' '}
            <span className="bootcamp-highlights-yellow">19 Subjects | System-Wise | High-Yield</span>
          </p>
        </div>
        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Concepts. Clarity. Confidence.</h2>
          <p className="bootcamp-highlights-description">
            With <strong>Dr. Zainab Vora</strong>, learning is not about memorizing more—it’s about
            understanding better. Complex topics are simplified with integrated, system-wise learning
            across all 19 subjects.
          </p>
          <ul className="bootcamp-highlights-points">
            <li>High-yield focus for NEET PG, INI-CET & FMGE</li>
            <li>System-wise structured preparation</li>
            <li>Built for retention, recall & real exam pressure</li>
          </ul>
          <p className="bootcamp-highlights-tagline">
            This is not just teaching. <span>This is the BTR approach.</span>
          </p>
        </div>
        <div className="bootcamp-highlights-image">
          <img
            src="https://cdn.dribbble.com/userupload/47178594/file/67a6d44caf08a8edf187a3f80c9938cb.png"
            alt="coreBTR BootCamp Class 2026 - Bottom"
          />
          <p className="bootcamp-highlights-subtitle-top">
            <span className="bootcamp-highlights-yellow">Real Exam Environment. Real Preparation.</span>
          </p>
        </div>
        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Consistent Testing. Real Progress.</h2>
          <p className="bootcamp-highlights-description">
            <strong> After completing each subject,</strong> you’ll take structured tests to assess
            your understanding and identify gaps. On non-class days, daily mini tests ensure you stay
            in the habit of solving MCQs
          </p>
          <p className="bootcamp-highlights-tagline">
            So practice becomes consistent,<span> not occasional.</span>
          </p>
        </div>
      </section>
    </div>
  );
}

function HighlightName({ text }) {
  const doctors = ['Dr. Zainab Vora', 'Dr. Apurv Mehra', 'Dr. Ravi Sharma'];
  const pattern = RegExp(`(${doctors.join('|')})`, 'gi');

  return (
    <>
      {text.split(pattern).map((part, index) =>
        doctors.some((doctor) => doctor.toLowerCase() === part.toLowerCase()) ? (
          <strong className="bfc-doctor-name" key={`${part}-${index}`}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function WhyStudentsPrefer() {
  const [active, setActive] = useState(0);
  const [, setTick] = useState(0);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const imageRef = useRef(null);
  useReveal(headerRef);
  useReveal(panelRef);
  useReveal(imageRef);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((value) => value + 1);
      setActive((value) => (value + 1) % preferSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = preferSlides[active];

  return (
    <div className="bootcamp-features-container">
      <section className="bootcamp-features-sections">
        <div className="bootcamp-features-what-you-get">
          <div className="bfc-header" ref={headerRef}>
            <div className="bootcamp-features-eyebrow">
              <span className="bootcamp-features-eyebrow-line" />
              <span className="bootcamp-features-eyebrow-text">WHAT&apos;S INSIDE</span>
            </div>
            <h2 className="bootcamp-features-section-heading">
              Why Students Prefer Core<span>BTR</span> Bootcamp
            </h2>
            <p className="bootcamp-features-lead">
              Great preparation is built on both the right learning and the right environment.{' '}
              <b>
                At coreBTR Bootcamp, structured teaching goes hand in hand with discipline,
                guidance, and a system designed to keep you consistent.
              </b>{' '}
              That&apos;s what makes the experience at Vidya Jeevan Experience Centre different—
              <b>it&apos;s not just a venue</b> but{' '}
              <b>a thoughtfully built ecosystem shaped by the journeys of thousands of students.</b>
            </p>
          </div>
          <div className="bfc-split-panel" ref={panelRef}>
            <div className="bfc-pointers">
              {preferSlides.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    className={`bfc-pointer-item${isActive ? ' bfc-pointer-active' : ''}`}
                    onClick={() => setActive(index)}
                    aria-label={`View ${item.title}`}
                    type="button"
                    key={item.number}
                  >
                    <div className="bfc-pointer-chip">
                      <span className="bfc-pointer-num">{item.number}</span>
                    </div>
                    <div className="bfc-pointer-content">
                      <div className="bfc-pointer-title-row">
                        <h3 className="bfc-pointer-title">{item.title}</h3>
                        <span className={`bfc-pointer-arrow${isActive ? ' bfc-arrow-active' : ''}`}>
                          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                            <path
                              d="M5 10h10M11 6l4 4-4 4"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                      <p className="bfc-pointer-body">
                        <HighlightName text={item.body} />
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="bfc-image-panel" ref={imageRef}>
              <div className="bfc-image-inner" key={active}>
                <img src={slide.image} alt={slide.title} className="bfc-fade-img" />
                <div className="bfc-image-overlay" />
                <div className="bfc-image-badge">
                  <span className="bfc-badge-num">{slide.number}</span>
                  <span className="bfc-badge-label">{slide.title}</span>
                </div>
              </div>
              <div className="bfc-dots">
                {preferSlides.map((item, index) => (
                  <button
                    className={`bfc-dot${index === active ? ' bfc-dot-active' : ''}`}
                    onClick={() => setActive(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    type="button"
                    key={item.number}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Mentors() {
  const [active, setActive] = useState(0);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const noteRef = useRef(null);
  useReveal(headerRef, 'ms-visible');
  useReveal(gridRef, 'ms-visible', 0.06);
  useReveal(noteRef);

  return (
    <>
      <section className="ms-section">
        <div className="ms-container">
          <div className="ms-header" ref={headerRef}>
            <div className="ms-eyebrow">
              <span className="ms-eyebrow-line" />
              <span className="ms-eyebrow-text">MEET YOUR MENTORS</span>
              <span className="ms-eyebrow-line" />
            </div>
            <h1 className="ms-h1">
              Mentorship That Keeps
              <br />
              You <span className="ms-h1-accent">Steady</span>
            </h1>
            <p className="ms-subhead">
              Guided by Dr. Zainab Vora along with Dr.Ravi Sharma & Dr.Apurv Mehra, you stay
              consistent, focused, and steady through every phase.
            </p>
          </div>
          <div className="ms-grid" ref={gridRef}>
            {mentors.map((mentor, index) => (
              <div
                className={`ms-card${active === index ? ' ms-card--active' : ''}`}
                style={{
                  '--accent': mentor.color,
                  '--accent-light': mentor.light,
                  '--delay': `${index * 0.12}s`,
                }}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(index)}
                key={mentor.id}
              >
                <div className="ms-img-wrap">
                  <img src={mentor.image} alt={mentor.name} className="ms-img" />
                </div>
                <div className="ms-card-body">
                  <div className="ms-card-bar" />
                  <h3 className="ms-card-name">{mentor.name}</h3>
                  <p className="ms-card-desc">{mentor.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="bfc-footer-note" ref={noteRef}>
        <div className="bfc-footer-inner">
          <div className="bfc-footer-left">
            <div className="bfc-footer-accent" />
            <h3 className="bfc-footer-title">{chooseNote.title}</h3>
          </div>
          <div className="bfc-footer-right">
            <p className="bfc-footer-intro">{chooseNote.intro}</p>
            <ul className="bfc-footer-bullets">
              {chooseNote.bullets.map((bullet) => (
                <li className="bfc-footer-bullet" key={bullet}>
                  <span className="bfc-bullet-dot" />
                  {bullet}
                </li>
              ))}
            </ul>
            <p className="bfc-footer-closing">{chooseNote.closing}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function WhatMakesDifferent() {
  const [visible, setVisible] = useState([]);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observers = itemRefs.current.map((node, index) => {
      if (!node) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((items) => [...new Set([...items, index])]);
          }
        },
        { threshold: 0.12 },
      );
      observer.observe(node);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  return (
    <section className="wd2-section">
      <div className="wd2-inner">
        <div className="wd2-header">
          <div className="wd2-eyebrow">
            <div className="wd2-eyebrow-line" />
            <span className="wd2-eyebrow-text">WHAT&apos;S INSIDE</span>
          </div>
          <h2 className="wd2-heading">
            What Makes It <span className="wd2-heading-accent">Different</span>
            <br />
            From Other Offline Classes
          </h2>
        </div>
        <div className="wd2-grid">
          {differenceCards.map((card, index) => (
            <div
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              className={`wd2-card ${card.color} ${visible.includes(index) ? 'wd2-in' : ''}`}
              style={{ '--i': index }}
              key={card.number}
            >
              <div className="wd2-card-num">{card.number}</div>
              <div className="wd2-card-body">
                <span className="wd2-card-tag">{card.tag}</span>
                <h3 className="wd2-card-title">{card.title}</h3>
                <p className="wd2-card-desc">{card.desc}</p>
              </div>
            </div>
          ))}
          <div
            ref={(node) => {
              itemRefs.current[5] = node;
            }}
            className={`wd2-banner ${visible.includes(5) ? 'wd2-in' : ''}`}
            style={{ '--i': 5 }}
          >
            <p className="wd2-banner-quote">
              At CoreBTR Bootcamp - <strong>We guide you all the way until you achieve your goal</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ParkingNotice() {
  return (
    <section className="parking-notice">
      <div className="parking-notice-card">
        <div className="parking-icon">⚠️</div>
        <h3>Parking Information</h3>
        <div className="parking-item">
          <h4>No On-Campus Parking</h4>
          <p>Parking facilities are not available within the Vidya Jeevan premises.</p>
        </div>
        <div className="parking-item">
          <h4>Parking at Your Own Risk</h4>
          <p>
            Vehicles parked outside the premises are solely the responsibility of their owners.
            Vidya Jeevan, its management, and staff shall not be liable for any loss, theft, damage,
            or other incidents involving parked vehicles.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <div className="bootcamp-cta-container">
      <section className="bootcamp-cta-info">
        <div className="bootcamp-cta-info-label">Join the Bootcamp</div>
        <p className="bootcamp-cta-info-CTA">
          If you’re ready to stop feeling lost and start seeing progress - this is where it begins.
        </p>
        <p className="bootcamp-cta-info-CTA">Start Your Transformation with CoreBTR Bootcamp</p>
        <a href="#">Join the Bootcamp</a>
      </section>
    </div>
  );
}

function BootcampPage() {
  return (
    <div>
      <Hero />
      <AboutBootcamp />
      <Programs />
      <Highlights />
      <WhyStudentsPrefer />
      <Mentors />
      <WhatMakesDifferent />
      <ParkingNotice />
      <FinalCta />
    </div>
  );
}

export default BootcampPage;
