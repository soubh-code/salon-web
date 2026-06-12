import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Eye,
  Hand,
  MapPin,
  Scissors,
  Sparkles,
  Star,
  UserRound,
} from 'lucide-react';
import heroAvif from '../avif bg1.avif';
import brandTrendy from './assets/brand-trendy.png';
import brandMakeover from './assets/brand-makeover.png';
import bridalMakeupImage from './assets/services/bridal-makeup.avif';
import hairColorImage from './assets/services/hair-color.avif';
import hairSpaImage from './assets/services/hair-spa.avif';
import hairStylingImage from './assets/services/hair-styling.avif';
import keratinImage from './assets/services/keratin.avif';
import lashExtensionsImage from './assets/services/lash-extensions.avif';
import nailArtImage from './assets/services/nail-art.avif';
import skinCareImage from './assets/services/skin-care.avif';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const womenServices = [
  ['Hair Styling', hairStylingImage],
  ['Hair Color', hairColorImage],
  ['Bridal Makeup', bridalMakeupImage],
  ['Skin Care', skinCareImage],
  ['Nail Art', nailArtImage],
  ['Lash Extensions', lashExtensionsImage],
  ['Hair Spa', hairSpaImage],
  ['Smoothening & Keratin', keratinImage],
];

const menServices = [
  ['Beard Trim', 'trimmer'],
  ['Clean Shave', 'razor'],
  ['Hair Colour', 'brush'],
  ['Hair Spa', 'bottles'],
  ['Haircut', 'scissors'],
  ['Facial Cleanup', 'cream'],
  ['Hair Styling', 'comb'],
  ['D-Tan', 'lotion'],
];

const testimonials = [
  ['Priya Sharma', 'Hair Colour & Balayage', 'Google Review', 'I came in for a simple haircut and left feeling like a completely different person. The stylists here genuinely understand your face shape and suggest what works - not just what is trending. My balayage is still getting compliments three months later.'],
  ['Ankita Mehra', 'Bridal Makeup', 'Instagram', 'Got my bridal makeup done here and I can confidently say it was the best decision I made for my wedding day. They stayed for 6 hours, touched up everything perfectly, and understood exactly the dewy finish I wanted. Zero cakey look. Absolutely flawless.'],
  ['Neha Kapoor', 'Lash Lift & Tint', 'Google Review', 'The lash lift changed my life - I know that sounds dramatic but my lashes look incredible every single morning. The technician was so precise and gentle. Six weeks in and they still look perfect. Already booked my next appointment.'],
  ['Riya & Arjun Singhania', 'Couples Grooming Session', 'Google Review', 'My husband and I both came for a couple grooming session. He got the beard shaping and hair spa done, I got a facial and nail art. The staff made both of us feel welcome - this is truly a premium unisex experience. Will be our go-to place.'],
  ['Simran Bhatia', 'Keratin Smoothening', 'Instagram', 'The keratin treatment they did is hands-down the smoothest my hair has ever been. I have tried three different salons before and nothing comes close to this result. The team also gave me a proper aftercare routine to follow - that level of detail is rare.'],
  ['Rohan Verma', 'Beard Trim & Facial Cleanup', 'Google Review', 'Walked in for a quick beard trim and ended up getting the full cleanup facial too - best impulse decision ever. The products they use smell incredible and my skin felt genuinely refreshed. The male grooming section here is proper luxury, not an afterthought.'],
];

async function decodeAvifFrames(src) {
  if (!('ImageDecoder' in window)) {
    return [];
  }

  const response = await fetch(src);
  const bytes = await response.arrayBuffer();
  const decoder = new ImageDecoder({ data: bytes, type: 'image/avif' });
  await decoder.tracks.ready;

  const track = decoder.tracks.selectedTrack;
  const frameCount = Number.isFinite(track?.frameCount) && track.frameCount > 1 ? track.frameCount : 1;
  const frames = [];

  for (let index = 0; index < frameCount; index += 1) {
    const { image } = await decoder.decode({ frameIndex: index });
    frames.push(image);
  }

  return frames;
}

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);
}

function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Trendy Makeover home">
        <span>Trendy Makeover</span>
        <small>Unisex Salon</small>
      </a>
      <nav>
        {['Home', 'For Her', 'For Him', 'Testimonials', 'Blogs', 'Contact Us'].map((item) => (
          <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`}>{item}</a>
        ))}
      </nav>
    </header>
  );
}

function ServiceIcon({ label, Icon }) {
  return (
    <button className="service-tile" type="button" aria-label={label}>
      <Icon size={30} strokeWidth={1.45} />
      <span>{label}</span>
    </button>
  );
}

function ProductMark({ type }) {
  const common = { strokeWidth: 1.45, vectorEffect: 'non-scaling-stroke' };
  return (
    <svg className={`product-mark ${type}`} viewBox="0 0 90 90" aria-hidden="true">
      {type === 'scissors' && <><path d="M24 61 62 23" {...common}/><path d="M29 29 66 66" {...common}/><circle cx="21" cy="66" r="8" {...common}/><circle cx="67" cy="71" r="8" {...common}/><path d="M54 30h22M52 36h21M50 42h19" {...common}/></>}
      {type === 'trimmer' && <><rect x="37" y="20" width="18" height="42" rx="5" {...common}/><path d="M34 18h24M35 24h22M41 62v10h10V62M22 42h10M22 49h10M22 56h10" {...common}/></>}
      {type === 'razor' && <><path d="M31 26c12 8 15 19 8 32M23 66h34" {...common}/><path d="M54 24h22M57 29h16M59 29 41 63" {...common}/><circle cx="30" cy="34" r="13" {...common}/></>}
      {type === 'brush' && <><path d="M35 24 53 68M29 26l12-5 7 18-12 5zM53 68c5 2 10 1 14-3" {...common}/><path d="M23 69c14-9 33-10 46-1" {...common}/></>}
      {type === 'bottles' && <><rect x="25" y="37" width="17" height="34" rx="5" {...common}/><rect x="50" y="31" width="17" height="40" rx="5" {...common}/><path d="M29 37v-8h9v8M54 31v-8h9v8M26 58h15M51 54h15" {...common}/><path d="M21 74c14 5 33 5 48 0" {...common}/></>}
      {type === 'cream' && <><path d="M30 36h30l-6 35H36zM34 28h22v8H34z" {...common}/><path d="M21 65c11-10 23-10 34 0M58 59c6-3 10-2 14 2" {...common}/></>}
      {type === 'comb' && <><path d="M32 23h20v48H32zM57 22l12 4-9 42-10-3z" {...common}/><path d="M25 38h34M25 44h34M25 50h34M25 56h34M25 62h34" {...common}/></>}
      {type === 'lotion' && <><rect x="35" y="27" width="22" height="44" rx="6" {...common}/><path d="M39 27v-7h14v7M38 50h16M63 62c6-10 6-21 0-31" {...common}/></>}
    </svg>
  );
}

function useOrbitRotation(autoRotateSpeed = 0.24) {
  const [rotation, setRotation] = useState(0);
  const rotationRef = useRef(0);
  const resumeAtRef = useRef(0);
  const resumeTimerRef = useRef(0);
  const manualTweenRef = useRef(0);

  const updateRotation = (updater) => {
    setRotation((value) => {
      const nextValue = typeof updater === 'function' ? updater(value) : updater;
      rotationRef.current = nextValue;
      return nextValue;
    });
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrame = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollTimer = 0;
    let isScrolling = false;

    const handleScroll = () => {
      const nextScrollY = window.scrollY;
      const delta = nextScrollY - lastScrollY;
      lastScrollY = nextScrollY;
      isScrolling = true;
      updateRotation((value) => value + delta * 0.11);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 140);
    };

    const tick = (time) => {
      const delta = Math.min(2.5, (time - lastTime) / 16.67);
      lastTime = time;
      if (!reduceMotion && !isScrolling && time > resumeAtRef.current) {
        updateRotation((value) => value + autoRotateSpeed * delta);
      }
      animationFrame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animationFrame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(scrollTimer);
      window.clearTimeout(resumeTimerRef.current);
      window.cancelAnimationFrame(manualTweenRef.current);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [autoRotateSpeed]);

  const rotateBy = (amount) => {
    resumeAtRef.current = performance.now() + 4000;
    window.clearTimeout(resumeTimerRef.current);
    window.cancelAnimationFrame(manualTweenRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      resumeAtRef.current = 0;
      updateRotation((value) => value + autoRotateSpeed * 12);
    }, 4000);

    const start = rotationRef.current;
    const target = start + amount;
    const duration = 820;
    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min(1, (time - startTime) / duration);
      const eased = 1 - ((1 - progress) ** 3);
      updateRotation(start + ((target - start) * eased));
      if (progress < 1) {
        manualTweenRef.current = window.requestAnimationFrame(animate);
      }
    };

    manualTweenRef.current = window.requestAnimationFrame(animate);
  };

  return [rotation, rotateBy];
}

function useOrbitSize() {
  const [size, setSize] = useState({ x: 560, y: 118 });

  useEffect(() => {
    const resize = () => {
      setSize({
        x: Math.min(570, Math.max(390, window.innerWidth * 0.39)),
        y: Math.min(138, Math.max(88, window.innerHeight * 0.13)),
      });
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return size;
}

function ScrollHero() {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const framesRef = { current: [] };
    const fallbackImage = new Image();
    let activeFrame = 0;
    let isKilled = false;

    const sizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    const drawCover = (source) => {
      const { w, h } = sizeCanvas();
      const sw = source.displayWidth || source.videoWidth || source.naturalWidth || source.width;
      const sh = source.displayHeight || source.videoHeight || source.naturalHeight || source.height;
      const scale = Math.max(w / sw, h / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(source, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    const drawProgress = (progress = 0) => {
      const frames = framesRef.current;
      const frameIndex = frames.length > 1 ? Math.round(progress * (frames.length - 1)) : 0;
      activeFrame = frameIndex;

      if (frames[frameIndex]) {
        drawCover(frames[frameIndex]);
        return;
      }

      if (fallbackImage.complete && fallbackImage.naturalWidth) {
        drawCover(fallbackImage);
      }
    };

    fallbackImage.src = heroAvif;
    fallbackImage.onload = () => drawProgress(activeFrame);

    decodeAvifFrames(heroAvif)
      .then((frames) => {
        if (isKilled || !frames.length) return;
        framesRef.current = frames;
        drawProgress(0);
        document.documentElement.style.setProperty('--avif-frame-count', String(frames.length));
      })
      .catch(() => {
        framesRef.current = [];
        drawProgress(0);
      });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 2.24)}`,
      scrub: 0.55,
      onUpdate: (self) => {
        drawProgress(self.progress);
        document.documentElement.style.setProperty('--hero-progress', self.progress.toFixed(3));
        document.documentElement.style.setProperty('--header-box-opacity', Math.min(1, Math.max(0, (self.progress - 0.32) * 5)).toFixed(3));
      },
    });

    const handleResize = () => drawProgress(trigger.progress);
    window.addEventListener('resize', handleResize);

    return () => {
      isKilled = true;
      window.removeEventListener('resize', handleResize);
      trigger.kill();
      framesRef.current.forEach((frame) => frame.close?.());
    };
  }, []);

  return (
    <section className="scroll-driver" id="home" ref={sectionRef}>
      <div className="canvas-stage">
        <canvas ref={canvasRef} className="hero-canvas" aria-label="Purple salon chair animation" />
        <div className="brand-intro-stage" aria-label="Trendy Makeover">
          <div className="brand-image-stack" aria-hidden="true">
            <img className="brand-word brand-word-trendy" src={brandTrendy} alt="" />
            <img className="brand-word brand-word-makeover" src={brandMakeover} alt="" />
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-copy reveal-sequence">
            <p className="location"><MapPin size={16} fill="currentColor" />Unisex Salon - Lajpat Nagar 2, New Delhi</p>
            <h1>Where Style<br />Becomes <em>You.</em></h1>
            <div className="divider" aria-hidden="true"><span /></div>
            <p className="kicker">Premium hair, makeup & beauty for every you.</p>
            <p className="body">Expert transformations, bridal perfection, and modern grooming - for women and men who expect the exceptional.</p>
            <div className="hero-services">
              {[
                ['Hair Transformations', Scissors],
                ['Bridal Makeup', Sparkles],
                ['Lash Lifts', Eye],
                ['Nail Art', Hand],
                ['Grooming for Men', UserRound],
              ].map(([label, Icon]) => <ServiceIcon key={label} label={label} Icon={Icon} />)}
            </div>
            <div className="cta-row">
              <a className="btn primary" href="#contact-us">Book Appointment <ArrowRight size={18} /></a>
              <a className="btn ghost" href="#for-her"><CalendarDays size={16} />View Services</a>
            </div>
          </div>
          <ForHim />
        </div>
      </div>
    </section>
  );
}

function ForHim() {
  const [rotation, rotateOrbitBy] = useOrbitRotation();
  const orbitSize = useOrbitSize();
  const angleStep = 360 / menServices.length;

  return (
    <div className="forhim-panel" id="for-him">
      <div className="forhim-copy forhim-element">
        <p className="eyebrow">For Him <span /></p>
        <h2><span>Grooming,</span><em>Refined for Him.</em></h2>
      </div>
      <div className="cta-row forhim-cta forhim-element">
        <a className="btn primary" href="#contact-us">Book Appointment <ArrowRight size={18} /></a>
        <a className="btn ghost" href="#for-her">Explore Services <ArrowRight size={16} /></a>
      </div>
      <div className="men-orbit" aria-label="For him services">
        <button className="orbit-arrow orbit-arrow-left" type="button" onClick={() => rotateOrbitBy(angleStep)} aria-label="Move services left">
          <ArrowLeft size={22} />
        </button>
        <button className="orbit-arrow orbit-arrow-right" type="button" onClick={() => rotateOrbitBy(-angleStep)} aria-label="Move services right">
          <ArrowRight size={22} />
        </button>
        {menServices.map(([name, icon], index) => {
          const angle = ((index * angleStep + rotation) % 360 + 360) % 360;
          const radian = angle * (Math.PI / 180);
          const x = Math.cos(radian) * orbitSize.x;
          const y = Math.sin(radian) * orbitSize.y;
          const depth = (Math.sin(radian) + 1) / 2;
          const side = Math.cos(radian);
          const mirrorFade = Math.min(1, Math.max(0, (depth - 0.18) / 0.2));
          const opacity = mirrorFade * (0.38 + depth * 0.62);
          const glow = Math.max(0, (depth - 0.46) / 0.54);

          return (
            <button
              type="button"
              className="men-card"
              key={name}
              style={{
                '--orbit-x': `${x.toFixed(2)}px`,
                '--orbit-y': `${y.toFixed(2)}px`,
                '--orbit-depth-z': `${(-150 + depth * 330).toFixed(2)}px`,
                '--orbit-scale': (0.7 + depth * 0.42).toFixed(3),
                '--orbit-opacity': opacity.toFixed(3),
                '--orbit-presence': mirrorFade.toFixed(3),
                '--orbit-pointer': opacity < 0.08 ? 'none' : 'auto',
                '--orbit-z': Math.round(8 + depth * 100),
                '--orbit-yaw': `${(-side * 13).toFixed(2)}deg`,
                '--orbit-pitch': `${((0.5 - depth) * 7).toFixed(2)}deg`,
                '--orbit-glow': glow.toFixed(3),
              }}
            >
              <strong>{name}</strong>
              <span>for men</span>
              <ProductMark type={icon} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ForHer() {
  const [title, setTitle] = useState('FOR HER');
  const [outgoingTitle, setOutgoingTitle] = useState(null);
  const [pendingTitle, setPendingTitle] = useState(null);
  const titleRef = useRef(title);
  const pendingTimerRef = useRef(0);
  const outgoingTimerRef = useRef(0);

  useEffect(() => () => {
    window.clearTimeout(pendingTimerRef.current);
    window.clearTimeout(outgoingTimerRef.current);
  }, []);

  const shownTitle = pendingTitle || title;

  const titleLetterStyle = (index, mode) => ({
    '--letter-delay': `${((index % 4) * 14) + (index * 3)}ms`,
    '--letter-duration': `${mode === 'out' ? 230 + ((index % 5) * 24) : 300 + ((index % 6) * 22)}ms`,
  });

  const renderTitleWords = (text, id, mode) => {
    let letterIndex = 0;
    return text.split(' ').map((word, wordIndex) => (
      <span className="forher-title-word" key={`${id}-${word}-${wordIndex}`}>
        {word.split('').map((letter) => {
          const currentIndex = letterIndex;
          letterIndex += 1;
          return <span key={`${id}-${word}-${currentIndex}`} style={titleLetterStyle(currentIndex, mode)}>{letter}</span>;
        })}
      </span>
    ));
  };

  const changeTitle = (nextTitle) => {
    const currentTitle = titleRef.current;
    if (currentTitle === nextTitle) return;
    const nextId = `${currentTitle}-${Date.now()}`;
    window.clearTimeout(pendingTimerRef.current);
    window.clearTimeout(outgoingTimerRef.current);
    setOutgoingTitle({ id: nextId, text: currentTitle });
    setPendingTitle(null);
    pendingTimerRef.current = window.setTimeout(() => {
      titleRef.current = nextTitle;
      setTitle(nextTitle);
    }, 300);
    outgoingTimerRef.current = window.setTimeout(() => {
      setOutgoingTitle((value) => (value?.id === nextId ? null : value));
      setPendingTitle(nextTitle);
    }, 285);
  };

  return (
    <section className="forher-section" id="for-her">
      <p className="forher-kicker">Services for her</p>
      <div className="women-strip" onMouseLeave={() => changeTitle('FOR HER')}>
        {womenServices.map(([label, image], index) => (
          <button className={`women-member ${title === label.toUpperCase() ? 'is-active' : ''}`} key={label} type="button" aria-label={label} onClick={() => changeTitle(label.toUpperCase())} onFocus={() => changeTitle(label.toUpperCase())} onMouseEnter={() => changeTitle(label.toUpperCase())}>
            <small>{String(index + 1).padStart(2, '0')}</small>
            <span className="service-image-frame" aria-hidden="true">
              <img src={image} alt="" />
            </span>
            <span className="sr-only">{label}</span>
          </button>
        ))}
      </div>
      <div className="forher-title" aria-label={shownTitle}>
        {outgoingTitle && (
          <h2 className="forher-title-line is-outgoing" key={outgoingTitle.id} aria-hidden="true">
            {renderTitleWords(outgoingTitle.text, outgoingTitle.id, 'out')}
          </h2>
        )}
        {!outgoingTitle && (
          <h2 className="forher-title-line is-incoming" key={shownTitle}>
            {renderTitleWords(shownTitle, shownTitle, 'in')}
          </h2>
        )}
      </div>
      <div className="forher-cta">
        <a className="btn primary" href="#contact-us">Book Appointment <ArrowRight size={18} /></a>
        <a href="#for-her">Explore Services</a>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % testimonials.length), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const shift = (delta) => setActive((value) => (value + delta + testimonials.length) % testimonials.length);
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-bg" aria-hidden="true" />
      <div className="section-heading">
        <p className="eyebrow">What Our Clients Say</p>
        <h2>Transformations That<br /><em>Speak for Themselves.</em></h2>
      </div>
      <div className="testimonial-carousel">
        <button className="nav-arrow prev" onClick={() => shift(-1)} aria-label="Previous testimonial"><ArrowLeft size={17} /></button>
        <div className="testimonial-track">
          {testimonials.map(([name, service, source, text], index) => {
            const offset = ((index - active + testimonials.length + 3) % testimonials.length) - 3;
            return (
              <article className={`testimonial-card ${offset === 0 ? 'active' : ''}`} key={name} style={{ '--offset': offset }}>
                <div className="stars">{Array.from({ length: 5 }).map((_, star) => <Star key={star} size={15} fill="currentColor" />)}</div>
                <span className="quote" aria-hidden="true">"</span>
                <p>{text}</p>
                <hr />
                <div className="client-row">
                  <div className="avatar">{name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
                  <div><strong>{name}</strong><span>{service}</span></div>
                  <small>{source.includes('Instagram') ? 'IG' : 'G'}</small>
                </div>
              </article>
            );
          })}
        </div>
        <button className="nav-arrow next" onClick={() => shift(1)} aria-label="Next testimonial"><ArrowRight size={17} /></button>
      </div>
      <div className="dots">{testimonials.map((item, index) => <button key={item[0]} aria-label={`Show testimonial ${index + 1}`} className={index === active ? 'active' : ''} onClick={() => setActive(index)} />)}</div>
    </section>
  );
}

function Blogs() {
  const posts = [
    ['Bridal Glow Prep', 'A calm seven-day beauty plan for soft skin, polished hair, and camera-ready makeup.'],
    ['Keratin Aftercare', 'Simple wash-day rules that keep smoothening results glossy, soft, and long lasting.'],
    ['Men\'s Grooming Edit', 'Beard, facial, and hair rituals that keep a refined look sharp between appointments.'],
  ];

  return (
    <section className="blogs" id="blogs">
      <div className="section-heading">
        <p className="eyebrow">Blogs</p>
        <h2>Salon Notes for<br /><em>Your Next Look.</em></h2>
      </div>
      <div className="blog-grid">
        {posts.map(([title, text]) => (
          <article className="blog-card" key={title}>
            <span>{title}</span>
            <p>{text}</p>
            <a href="#contact-us">Book a consult <ArrowRight size={16} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  useLenis();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.style.setProperty('--brand-intro-load', 1);
      return;
    }
    const heroTimeline = gsap.timeline();
    heroTimeline
      .from('.hero-canvas', { opacity: 0, scale: 1.025, duration: 0.9, ease: 'power2.out' })
      .to(document.documentElement, { '--brand-intro-load': 1, duration: 0.01 })
      .from('.brand-word-trendy', { opacity: 0, x: -120, duration: 0.8, ease: 'power3.out' })
      .from('.brand-word-makeover', { opacity: 0, y: 120, duration: 0.8, ease: 'power3.out' }, '-=0.52')
      .from('.navbar', { opacity: 0, duration: 0.55, ease: 'power2.out' }, '-=0.18')
      .from('.reveal-sequence > *', { opacity: 0, y: 24, stagger: 0.1, duration: 0.65, ease: 'power3.out' }, '-=0.1');
    gsap.from('.forhim-element', { opacity: 0, y: 28, scale: 0.94, stagger: 0.07, duration: 0.7, ease: 'back.out(1.35)', scrollTrigger: { trigger: '.forhim-panel', start: 'top 55%' } });
    gsap.from('.women-member', { y: -22, stagger: 0.06, duration: 0.6, scrollTrigger: { trigger: '.forher-section', start: 'top 70%' } });
    gsap.from('.forher-title, .forher-cta', { opacity: 0, scale: 0.88, y: 20, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.forher-section', start: 'top 65%' } });
    gsap.from('.section-heading', { y: 26, duration: 0.75, scrollTrigger: { trigger: '.testimonials', start: 'top 70%' } });
  }, []);
  return (
    <>
      <Navbar />
      <main>
        <ScrollHero />
        <ForHer />
        <Testimonials />
        <Blogs />
        <section className="contact" id="contact-us">
          <p className="eyebrow">Contact Us</p>
          <h2>Ready for your next look?</h2>
          <a className="btn primary" href="tel:+910000000000">Book Appointment <ArrowRight size={18} /></a>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
