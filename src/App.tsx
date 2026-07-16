import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Volume2, VolumeX, HelpCircle, Info, Lock } from 'lucide-react';

import coverImg from './assets/images/mythos_cover_updated.jpg';
import endingCoverImg from './assets/images/mythos_ending_cover.jpg';
import chaosImg from './assets/images/infinite_chaos_1784193461287.jpg';
import creationImg from './assets/images/cosmic_creation_1784193475974.jpg';
import warImg from './assets/images/cosmic_war_1784193488466.jpg';
import awakeningImg from './assets/images/mystic_awakening_1784193500900.jpg';
import pegasusImg from './assets/images/winged_guardians_1784193512432.jpg';
import natureImg from './assets/images/mother_nature_1784193525601.jpg';
import wallpaperImg from './assets/images/wallpaper.jpg';

interface Story {
  chapterTitle: string;
  body: string;
}

function FloatingText({ text }: { text: string }) {
  return (
    <p 
      className="floating-sentence font-serif-playfair text-[#f5f2eb] text-[11px] md:text-xs lg:text-[13px] italic tracking-wide leading-relaxed text-center select-none max-w-[95%] mx-auto"
      style={{
        animation: 'sentenceSway 8s ease-in-out infinite alternate',
        textShadow: '0 1px 2px rgba(0,0,0,1), 0 2px 6px rgba(0,0,0,1), 0 4px 12px rgba(0,0,0,0.95), 0 0 10px rgba(212, 175, 55, 0.45)'
      }}
    >
      {text}
    </p>
  );
}

function MysticTitle({ title, hidden = false }: { title: string; hidden?: boolean }) {
  if (!title) return null;
  return (
    <div className={`flex flex-col items-center mb-2.5 ${hidden ? 'opacity-0 pointer-events-none select-none' : ''}`}>
      <h3 
        className="font-mystic text-[13px] md:text-sm lg:text-[15px] font-semibold uppercase tracking-[0.2em] text-[#e5c158] text-center"
        style={{ textShadow: '0 1px 2px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,1), 0 0 12px rgba(229,193,88,0.5)' }}
      >
        {title}
      </h3>
      <div className="flex items-center justify-center gap-2 mt-1 text-[#e5c158]/80 text-[10px] tracking-widest select-none animate-pulse">
        <span className="w-5 h-[1px] bg-gradient-to-r from-transparent to-[#e5c158]"></span>
        <span>✧</span>
        <span className="w-5 h-[1px] bg-gradient-to-l from-transparent to-[#e5c158]"></span>
      </div>
    </div>
  );
}

function MagicLights() {
  return (
    <>
      <div className="magic-page-glow" />
      <div className="magic-sparkles-container">
        <div className="sparkle sparkle-1" />
        <div className="sparkle sparkle-2" />
        <div className="sparkle sparkle-3" />
        <div className="sparkle sparkle-4" />
        <div className="sparkle sparkle-5" />
        <div className="sparkle sparkle-6" />
        <div className="sparkle sparkle-7" />
        <div className="sparkle sparkle-8" />
      </div>
      <div className="light-ray ray-1" />
      <div className="light-ray ray-2" />
    </>
  );
}

export default function App() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);
  const [transitioningPageIndex, setTransitioningPageIndex] = useState<number | null>(null);
  const [flippedPages, setFlippedPages] = useState<boolean[]>([false, false, false, false, false]);
  const [zIndices, setZIndices] = useState<number[]>([5, 4, 3, 2, 1]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lang, setLang] = useState<'tr' | 'eng'>('tr');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeForwardIndex = flippedPages.filter(Boolean).length;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const modal = e.currentTarget;
    const rect = modal.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Calculated tilt degrees for spectacular physical depth
    const rotateX = -(y / (rect.height / 2)) * 12; // Max 12 deg up/down
    const rotateY = (x / (rect.width / 2)) * 14;  // Max 14 deg left/right
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Mythos Realm audio synthesizer (ambient wind & magic hum)
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let osc1: OscillatorNode | null = null;
    let osc2: OscillatorNode | null = null;
    let gainNode: GainNode | null = null;
    let biquadFilter: BiquadFilterNode | null = null;

    if (isPlaying) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtx = new AudioContextClass();
        
        // Low magic drone osc
        osc1 = audioCtx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // A1 note

        // Ambient fifth harmony osc
        osc2 = audioCtx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(82.4, audioCtx.currentTime); // E2 note for warmth

        gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);

        // Lowpass filter to create an atmospheric rumble/wind
        biquadFilter = audioCtx.createBiquadFilter();
        biquadFilter.type = 'lowpass';
        biquadFilter.frequency.setValueAtTime(120, audioCtx.currentTime);

        // LFO for ambient wind modulation
        const lfo = audioCtx.createOscillator();
        lfo.frequency.setValueAtTime(0.2, audioCtx.currentTime); // 0.2Hz
        const lfoGain = audioCtx.createGain();
        lfoGain.gain.setValueAtTime(30, audioCtx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(biquadFilter.frequency);

        osc1.connect(biquadFilter);
        osc2.connect(biquadFilter);
        biquadFilter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
        lfo.start();
      } catch (e) {
        console.warn('AudioContext not supported or blocked:', e);
      }
    }

    return () => {
      if (osc1) osc1.stop();
      if (osc2) osc2.stop();
      if (audioCtx) audioCtx.close();
    };
  }, [isPlaying]);

  // Sync scroll lock
  useEffect(() => {
    if (isBookOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isBookOpen]);

  const toggleBook = (open: boolean) => {
    setIsBookOpen(open);
    if (!open) {
      // Reset all pages to closed state
      setFlippedPages([false, false, false, false, false]);
      setZIndices([5, 4, 3, 2, 1]);
      setTransitioningPageIndex(null);
    }
  };

  const handlePageClick = (index: number) => {
    setTransitioningPageIndex(index);
    const nextFlipped = [...flippedPages];
    nextFlipped[index] = !flippedPages[index];
    setFlippedPages(nextFlipped);

    // After the flip transition finishes (850ms), reset the transitioning page index
    setTimeout(() => {
      setTransitioningPageIndex(prev => prev === index ? null : prev);
    }, 850);

    // Update Z-Index after the 250ms half-flip delay to ensure realistic layered depth
    setTimeout(() => {
      setZIndices(prevZ => {
        const nextZ = [...prevZ];
        nextFlipped.forEach((flipped, idx) => {
          nextZ[idx] = flipped ? idx + 1 : nextFlipped.length - idx;
        });
        return nextZ;
      });
    }, 250);
  };

  const translations = {
    tr: {
      title: 'Mythos Realm',
      subtitle: 'Evrensel Mitoloji ve Kadim Efsanelerin Dijital Serüveni',
      intro: 'Asırlar boyu kıtalardan kıtalara fısıldanan destansı hikayeler, tanrılar ve efsanevi yaratıklar artık parmaklarınızın ucunda. Gökyüzünün koruyucuları, yeraltının efendileri ve kutsal canavarlar 3 boyutlu etkileşimli kitabımızda canlanıyor.',
      exploreBtn: 'Hikayeleri Oku',
      home: 'Anasayfa',
      about: 'Hakkımızda',
      closeBook: 'Kapat',
      flipHelp: 'Sayfaları çevirmek için sayfanın sağ veya sol kenarına tıklayın.',
      aboutTitle: 'Proje Hakkında',
      aboutP1: 'Mythos Realm (Mitoloji Diyarı), evrensel mitolojinin mistik dünyasını modern web teknolojileri ve üç boyutlu etkileşimli sayfa tasarımları ile sunan bir kültür-sanat çalışmasıdır.',
      aboutP2: 'Projenin odağında yer alan 3D Kitap, kullanıcıya gerçekçi bir kitap okuma tecrübesi sunmak amacıyla tamamen CSS 3 Boyutlu Dönüşüm (CSS 3D Transforms) prensipleri kullanılarak hayata geçirilmiştir. Tasarımdaki derinlik hissi ve katman z-index optimizasyonları sayesinde, sayfaları çevirirken akıcı ve pürüzsüz bir animasyon elde edilmiştir.',
      aboutP3: 'Görseller, efsanelerin ruhunu canlandırmak üzere asil altın sarısı ve mistik koyu tonların birleşiminden oluşan özel bir palet ile hazırlanmıştır.',
      aboutInfoTitle: 'Proje Detayları',
      aboutInfo1: 'Konsept, Görseller ve CSS Tasarımı: Sezin Temel',
      aboutInfo2: 'Dönüşüm & Geliştirme: AI Coding Agent',
      aboutInfo3: 'Tarih: Temmuz 2026',
      endText: 'SON',
      endP: 'Kadim efsanelerin gizemli kapısı şimdilik kapanıyor. Destanların kutlu fısıltıları zihninizde yankılanmaya devam etsin.',
      creator: 'Tasarım: Sezin Temel © 2026',
      footerText: 'MYTHOS REALM • MİTOLOJİSİ PORTALI © 2026 Sezin Temel.',
      bookListTitle: 'Efsaneler Kitaplığı',
      bookListSubtitle: 'Okumak istediğiniz kadim destanı seçin...',
      book1: '1. Kitap',
      book1Sub: 'Evrensel Mitoloji Efsaneleri',
      book2: '2. Kitap',
      book2Sub: 'İskandinav Mitolojisi',
      book3: '3. Kitap',
      book3Sub: 'Mısır Mitolojisi',
      comingSoon: 'Çok Yakında',
      readNow: 'Kitabı Oku'
    },
    eng: {
      title: 'Mythos Realm',
      subtitle: 'Digital Odyssey of Universal Mythology & Ancient Legends',
      intro: 'Epic tales whispered across continents, gods, and mythical creatures are now at your fingertips. Guardians of the skies, lords of the underworld, and sacred beasts come alive in our 3D interactive book.',
      exploreBtn: 'Read Legends',
      home: 'Home',
      about: 'About',
      closeBook: 'Close',
      flipHelp: 'Click on the right or left edge of the page to turn pages.',
      aboutTitle: 'About the Project',
      aboutP1: 'Mythos Realm is a cultural-artistic work that presents the mystical world of universal mythology through modern web technologies and three-dimensional interactive page designs.',
      aboutP2: 'The 3D Book at the heart of the project was brought to life using entirely CSS 3D Transforms principles to offer a realistic reading experience. Thanks to the depth perception and layered z-index optimizations in the design, a fluid and smooth animation is achieved while flipping pages.',
      aboutP3: 'The visuals are crafted with a special palette of noble golden yellow and mystical dark tones to evoke the spirit of ancient epics.',
      aboutInfoTitle: 'Project Details',
      aboutInfo1: 'Concept, Visuals & CSS Design: Sezin Temel',
      aboutInfo2: 'Transformation & Development: AI Coding Agent',
      aboutInfo3: 'Date: July 2026',
      endText: 'THE END',
      endP: 'The mysterious door of ancient legends closes for now. May the sacred whispers of epics continue to echo in your mind.',
      creator: 'Design: Sezin Temel © 2026',
      footerText: 'MYTHOS REALM • MİTOLOJİSİ PORTALI © 2026 Sezin Temel.',
      bookListTitle: 'Library of Legends',
      bookListSubtitle: 'Select the ancient epic you wish to read...',
      book1: 'Book 1',
      book1Sub: 'Legends of Universal Mythology',
      book2: 'Book 2',
      book2Sub: 'Norse Mythology',
      book3: 'Book 3',
      book3Sub: 'Egyptian Mythology',
      comingSoon: 'Coming Soon',
      readNow: 'Read Book'
    }
  };

  const stories: Story[] = [
    {
      chapterTitle: lang === 'tr' ? 'Önsöz: Sonsuz Kaos' : 'Prologue: Infinite Chaos',
      body: lang === 'tr'
        ? 'Evrenin yaratılmasından önceki uçsuz bucaksız boşluk ve ilk fısıltılar. Tüm kadim inanışlarda varoluş, dipsiz ve karanlık bir okyanusun derinliklerindeki sessizlikle başlar. Bu kaos, düzenin ve ışığın doğuşunu hazırlayan kozmik bir rahimdir.'
        : 'The vast emptiness and the first whispers before the creation of the universe. In all ancient beliefs, existence begins with a silence in the depths of a bottomless, dark ocean. This chaos is a cosmic womb preparing the birth of order and light.'
    },
    {
      chapterTitle: lang === 'tr' ? 'Kozmik Düzen ve Yaratılış' : 'Cosmic Order & Creation',
      body: lang === 'tr'
        ? 'Kaos deryasından yükselen ilk toprak parçası ve gökyüzü ile yeryüzünün ayrılışı. İlahi irade, suların üzerine can üfleyerek kozmik düzeni kurdu. Dağlar yükseldi, nehirler akmaya başladı ve yaşamın ilk tohumları dünyaya serpildi.'
        : 'The first piece of land rising from the sea of chaos, and the separation of heaven and earth. The divine will breathed life upon the waters to establish the cosmic order. Mountains rose, rivers flowed, and the first seeds of life scattered across the earth.'
    },
    {
      chapterTitle: lang === 'tr' ? 'Kutsal Kozmik Savaş' : 'Sacred Cosmic War',
      body: lang === 'tr'
        ? 'Evrenin hakimiyeti için ışık ile karanlığın, göklerin yüce efendileri ile yeraltının kadim devlerinin destansı savaşı. Bu kutsal çarpışma, evrendeki gece ve gündüzün döngüsünü, iyilik ve kötülük arasındaki ezeli dengeyi mühürlemiştir.'
        : 'The epic battle between light and darkness, the supreme lords of the heavens and the ancient giants of the underworld for the dominion of the universe. This sacred clash sealed the cycle of day and night, and the eternal balance between good and evil.'
    },
    {
      chapterTitle: lang === 'tr' ? 'Kanatlı Muhafızlar ve Göksel Atlar' : 'Winged Guardians & Celestial Horses',
      body: lang === 'tr'
        ? 'Gökyüzünün rüzgarlarından hızlı süzülen gümüş kanatlı atlar ve mitolojik bekçiler. Onlar sadece kahramanların yoldaşları değil, yeryüzü ile gökyüzü arasındaki kutsal köprülerdir. Kanatları, insan ruhunun özgürlüğe ve göklere duyduğu sonsuz özlemi simgeler.'
        : 'Silver-winged horses and mythological guardians flying faster than the winds of heaven. They are not merely companions to heroes, but sacred bridges between earth and sky. Their wings symbolize the human soul\'s eternal longing for freedom and the heavens.'
    },
    {
      chapterTitle: lang === 'tr' ? 'Doğa Ana\'nın Şefkati' : 'Compassion of Mother Nature',
      body: lang === 'tr'
        ? 'Doğumun, çocukların ve yeryüzündeki tüm bereketin kutsal koruyucusu. Gümüş kanatlarıyla gökten süzülerek ocakları ısıtan, yuvalara kutlu bereket getiren ebedi şefkat. O, evrensel yaşam döngüsünün en asil, koruyucu ve yaratıcı gücüdür.'
        : 'The sacred guardian of birth, children, and all abundance on earth. The eternal compassion gliding down from the heavens with silver wings, warming hearths and bringing sacred prosperity. She is the most noble, protective, and creative power of the universal life cycle.'
    }
  ];

  const t = translations[lang];

  return (
    <div 
      className="relative min-h-screen"
      style={{
        backgroundImage: `url(${wallpaperImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'scroll'
      }}
    >
      {/* Üst Menü */}
      <div className="menu relative">
        {/* Merkez Kısım: Anasayfa ve Hikayeler */}
        <div className="flex items-center justify-center">
          <button 
            onClick={() => {
              setIsSelectionOpen(false);
              toggleBook(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
            className="menu-btn"
          >
            {lang === 'tr' ? 'Anasayfa' : 'Home'}
          </button>
          <span className="menu-divider">|</span>
          <button 
            onClick={() => setIsSelectionOpen(true)} 
            className="menu-btn"
          >
            {lang === 'tr' ? 'Hikayeler' : 'Stories'}
          </button>
        </div>

        {/* Sağ Köşe: Dil Seçimi ve Ambiyans Müzik */}
        <div className="absolute right-4 md:right-8 flex items-center space-x-3">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 border border-[#d4af37]/20 rounded-full hover:bg-[#d4af37]/10 hover:border-[#d4af37]/50 transition-all text-[#d4af37] bg-black/20"
            title="Ambient Music / Ambiyans"
            style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {isPlaying ? <Volume2 style={{ width: '13px', height: '13px' }} /> : <VolumeX style={{ width: '13px', height: '13px' }} />}
          </button>
          <span className="text-[#d4af37]/30 text-sm select-none">|</span>
          <div className="flex items-center">
            <button 
              onClick={() => setLang('tr')} 
              className={`menu-lang-btn ${lang === 'tr' ? 'active' : ''}`}
            >
              TR
            </button>
            <span className="text-[#d4af37]/40 text-[10px] select-none">/</span>
            <button 
              onClick={() => setLang('eng')} 
              className={`menu-lang-btn ${lang === 'eng' ? 'active' : ''}`}
            >
              ENG
            </button>
          </div>
        </div>
      </div>

      {/* KARARTMA KATMANI & İÇERİK ALANI (Exactly using original style.css classes) */}
      <div className="overlay">
        <div className="content">
          <h1>{t.title}</h1>
          <p className="intro">
            {lang === 'tr' 
              ? 'Mitolojik karakterlerden ilham alan hikaye sayfama hoş geldiniz.' 
              : 'Welcome to my story page inspired by mythological characters.'}
          </p>

          <h2>{lang === 'tr' ? 'Hakkımda' : 'About Me'}</h2>
          <p>
            {lang === 'tr' 
              ? 'Merhaba, ben Sezin. Web geliştirmeyi kendi kendime öğrenen bir mühendislik öğrencisiyim. Bu öğrenme sürecini daha keyifli hale getirmek için sitemi en büyük tutkularımdan biri olan mitoloji üzerine kurmaya karar verdim. Bu proje, teknik yolumun kadim efsanelerin zamansız dünyasıyla kesiştiği yerdir.' 
              : "Hi, I'm Sezin. I'm an engineering student currently teaching myself web development. To make this learning journey more enjoyable, I decided to build this site around one of my biggest passions: mythology. This project is where my technical path meets the timeless world of ancient legends."}
          </p>

          {/* Stories Link (Exactly matched to original styling link) */}
          <div className="flex flex-col items-center justify-center mt-8 space-y-4">
            <button 
              onClick={() => setIsSelectionOpen(true)}
              className="stories-link"
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'block', margin: '0 auto' }}
            >
              {lang === 'tr' ? 'Hikayeleri Oku' : 'Stories'}
            </button>
            <div 
              onClick={() => setIsSelectionOpen(true)}
              className="cursor-pointer transition-all duration-300 hover:text-white hover:scale-105 active:scale-95 text-center"
              style={{ 
                fontFamily: '"Great Vibes", cursive', 
                fontSize: '28px', 
                color: '#ffd700', 
                textDecoration: 'underline', 
                display: 'block',
                lineHeight: '1.4',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              {lang === 'tr' 
                ? "Mitoloji Diyarı'na adım atın ve antik çağın fısıltılarını dinleyin..." 
                : "Enter the Mythos Realm and listen to the whispers of antiquity..."}
            </div>
          </div>
        </div>
      </div>

      {/* Book Selection Overlay (Exactly '1. Kitap' Box as requested) */}
      {isSelectionOpen && (
        <div className="fixed inset-0 z-45 bg-black/45 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <span 
            className="close-button" 
            onClick={() => setIsSelectionOpen(false)} 
            title={t.closeBook}
          >
            &times;
          </span>

          <div className="text-center max-w-4xl w-full p-8 md:p-12 relative z-10 flex flex-col items-center justify-center">
            <h2 className="font-script text-6xl md:text-7xl text-[#d4af37] mb-2 mt-0">
              {t.bookListTitle}
            </h2>
            <p className="text-amber-100/70 font-serif-playfair text-base md:text-lg mb-8 max-w-md mx-auto text-center leading-normal">
              {t.bookListSubtitle}
            </p>
            <div className="w-24 h-px bg-[#d4af37]/30 mx-auto mb-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
              {/* Exactly Card 1: '1. Kitap' */}
              <div 
                onClick={() => {
                  toggleBook(true);
                }}
                className="cursor-pointer p-8 bg-black/50 border border-[#d4af37]/30 rounded-xl hover:bg-black/75 hover:border-[#d4af37] hover:scale-[1.03] transition-all duration-300 group flex flex-col items-center justify-center relative overflow-hidden min-h-[220px] backdrop-blur-md shadow-2xl"
              >
                <Sparkles className="w-10 h-10 text-[#d4af37] mb-4 group-hover:animate-pulse group-hover:scale-110 transition-transform duration-300" />
                <span className="font-script text-4xl text-[#d4af37] group-hover:text-white transition-all">
                  {t.book1}
                </span>
                <span className="text-sm font-serif-playfair text-amber-100/70 mt-2 text-center leading-snug">
                  {t.book1Sub}
                </span>
                <div className="mt-4 px-5 py-1 border border-[#d4af37]/40 rounded text-xs font-serif-playfair text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-300">
                  {t.readNow}
                </div>
              </div>

              {/* Card 2: '2. Kitap' (Locked) */}
              <div 
                className="p-8 bg-black/25 border border-[#d4af37]/10 rounded-xl flex flex-col items-center justify-center relative overflow-hidden min-h-[220px] backdrop-blur-md shadow-2xl opacity-60 select-none"
              >
                <Lock className="w-8 h-8 text-[#d4af37]/40 mb-4" />
                <span className="font-script text-3xl text-[#d4af37]/60">
                  {t.book2}
                </span>
                <span className="text-xs font-serif-playfair text-amber-100/40 mt-2 text-center leading-snug">
                  {t.book2Sub}
                </span>
                <div className="mt-4 px-4 py-1 border border-[#d4af37]/10 rounded text-[10px] uppercase tracking-wider font-serif-playfair text-[#d4af37]/40 bg-black/10">
                  {t.comingSoon}
                </div>
              </div>

              {/* Card 3: '3. Kitap' (Locked) */}
              <div 
                className="p-8 bg-black/25 border border-[#d4af37]/10 rounded-xl flex flex-col items-center justify-center relative overflow-hidden min-h-[220px] backdrop-blur-md shadow-2xl opacity-60 select-none"
              >
                <Lock className="w-8 h-8 text-[#d4af37]/40 mb-4" />
                <span className="font-script text-3xl text-[#d4af37]/60">
                  {t.book3}
                </span>
                <span className="text-xs font-serif-playfair text-amber-100/40 mt-2 text-center leading-snug">
                  {t.book3Sub}
                </span>
                <div className="mt-4 px-4 py-1 border border-[#d4af37]/10 rounded text-[10px] uppercase tracking-wider font-serif-playfair text-[#d4af37]/40 bg-black/10">
                  {t.comingSoon}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3D BOOK POPUP MODAL (Enhanced with dynamic 3D tilt tracking and portal background) */}
      <div 
        className={`modal ${isBookOpen ? 'show' : ''}`} 
        style={{ display: isBookOpen ? 'flex' : 'none' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Celestial Portal Background (Teleport into another universe) */}
        <div className="portal-background">
          <div className="portal-nebula"></div>
          <div className="portal-ring ring-1"></div>
          <div className="portal-ring ring-2"></div>
          <div className="portal-ring ring-3"></div>
          <div className="portal-stars"></div>
        </div>

        {/* Floating Close Button */}
        <span className="close-button" onClick={() => toggleBook(false)} title={t.closeBook}>&times;</span>
        
        {/* Responsive Info Note for better UX */}
        <div className="absolute bottom-6 left-6 text-sm text-[#d4af37] font-serif-playfair hidden lg:flex items-center gap-2 bg-black/80 p-3 border border-[#d4af37]/30 rounded backdrop-blur-sm z-30">
          <HelpCircle className="w-4 h-4 text-[#d4af37]" />
          <span>{t.flipHelp}</span>
        </div>

        {/* 3D Book Container */}
        <div 
          id="bookContainer" 
          className={`book-container ${flippedPages[0] ? 'opened' : ''}`}
          style={{
            transform: flippedPages[0] 
              ? `translateX(calc(min(550px, 38vw, 55vh) / 2)) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` 
              : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: transitioningPageIndex !== null ? 'transform 0.85s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.15s ease-out'
          }}
        >
          <div className="book">
            
            {/* PAGE 0 (Cover Page) */}
            <div 
              className={`page ${flippedPages[0] ? 'flipped' : ''}`} 
              onClick={() => handlePageClick(0)}
              style={{ 
                zIndex: transitioningPageIndex === 0 ? 10 : zIndices[0],
                pointerEvents: (activeForwardIndex === 0 || activeForwardIndex === 1) ? 'auto' : 'none'
              }}
            >
              {/* Front side (Hard Cover Front) */}
              <div className="front-side cover-front relative">
                <img className="full-page-img" src={coverImg} alt="Mythos Realm" referrerPolicy="no-referrer" />
                <MagicLights />
              </div>
              {/* Back side (Intro / Page 1) */}
              <div className="back-side paper">
                <img className="full-page-img" src={chaosImg} alt="Chapter 1" referrerPolicy="no-referrer" />
                <div className="story-text-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[0].chapterTitle} />
                    <FloatingText text={stories[0].body} />
                  </div>
                </div>
                <div className="page-number">1</div>
              </div>
            </div>

            {/* PAGE 1 (Order & Creation) */}
            <div 
              className={`page ${flippedPages[1] ? 'flipped' : ''}`} 
              onClick={() => handlePageClick(1)}
              style={{ 
                zIndex: transitioningPageIndex === 1 ? 10 : zIndices[1],
                pointerEvents: (activeForwardIndex === 1 || activeForwardIndex === 2) ? 'auto' : 'none'
              }}
            >
              {/* Front side - Page 2 */}
              <div className="front-side paper">
                <img className="full-page-img" src={creationImg} alt="Chapter 2" referrerPolicy="no-referrer" />
                <div className="story-text-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[1].chapterTitle} />
                    <FloatingText text={stories[1].body} />
                  </div>
                </div>
                <div className="page-number">2</div>
              </div>
              {/* Back side (Double Spread 1 Left - Page 3) */}
              <div className="back-side paper spread-side split-left relative">
                <img className="spread-img-raw" src={warImg} alt="Spread 1 Left" referrerPolicy="no-referrer" />
                <MagicLights />
                <div className="double-spread-overlay left-spread-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[2].chapterTitle} />
                    <FloatingText text={lang === 'tr' 
                      ? 'Evrenin hakimiyeti için ışık ile karanlığın, göklerin yüce efendileri ile yeraltının kadim devlerinin destansı savaşı.' 
                      : 'The epic battle between light and darkness, the supreme lords of the heavens and the ancient giants of the underworld.'} 
                    />
                  </div>
                </div>
                <div className="page-number">3</div>
              </div>
            </div>

            {/* PAGE 2 (Double Spread 1 Right & Double Spread 2 Left) */}
            <div 
              className={`page ${flippedPages[2] ? 'flipped' : ''}`} 
              onClick={() => handlePageClick(2)}
              style={{ 
                zIndex: transitioningPageIndex === 2 ? 10 : zIndices[2],
                pointerEvents: (activeForwardIndex === 2 || activeForwardIndex === 3) ? 'auto' : 'none'
              }}
            >
              {/* Front side (Double Spread 1 Right - Page 4) */}
              <div className="front-side paper spread-side split-right relative">
                <img className="spread-img-raw" src={warImg} alt="Spread 1 Right" referrerPolicy="no-referrer" />
                <MagicLights />
                <div className="double-spread-overlay right-spread-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[2].chapterTitle} hidden={true} />
                    <FloatingText text={lang === 'tr' 
                      ? 'Bu kutsal çarpışma, evrendeki gece ve gündüzün döngüsünü, iyilik ve kötülük arasındaki ezeli dengeyi mühürlemiştir.' 
                      : 'This sacred clash sealed the cycle of day and night, and the eternal balance between good and evil.'} 
                    />
                  </div>
                </div>
                <div className="page-number">4</div>
              </div>
              {/* Back side (Double Spread 2 Left - Page 5) */}
              <div className="back-side paper spread-side split-left relative">
                <img className="spread-img-raw" src={awakeningImg} alt="Spread 2 Left" referrerPolicy="no-referrer" />
                <MagicLights />
                <div className="double-spread-overlay left-spread-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={lang === 'tr' ? 'Mistik Aydınlanma' : 'Mystic Awakening'} />
                    <FloatingText text={lang === 'tr' 
                      ? 'Efsanelerin asil ışığı karanlığı yırtar ve bilincin derinliklerine süzülür.' 
                      : 'The noble light of legends tears through darkness and flows into the depths of consciousness.'} 
                    />
                  </div>
                </div>
                <div className="page-number">5</div>
              </div>
            </div>

            {/* PAGE 3 (Double Spread 2 Right & Winged Guardians) */}
            <div 
              className={`page ${flippedPages[3] ? 'flipped' : ''}`} 
              onClick={() => handlePageClick(3)}
              style={{ 
                zIndex: transitioningPageIndex === 3 ? 10 : zIndices[3],
                pointerEvents: (activeForwardIndex === 3 || activeForwardIndex === 4) ? 'auto' : 'none'
              }}
            >
              {/* Front side (Double Spread 2 Right - Page 6) */}
              <div className="front-side paper spread-side split-right relative">
                <img className="spread-img-raw" src={awakeningImg} alt="Spread 2 Right" referrerPolicy="no-referrer" />
                <MagicLights />
                <div className="double-spread-overlay right-spread-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={lang === 'tr' ? 'Mistik Aydınlanma' : 'Mystic Awakening'} hidden={true} />
                    <FloatingText text={lang === 'tr' 
                      ? 'Kadim bilgeliğin fısıltısı, her sayfada yeniden canlanan kutsal bir yolculuktur.' 
                      : 'The whisper of ancient wisdom is a sacred journey reborn on every page.'} 
                    />
                  </div>
                </div>
                <div className="page-number">6</div>
              </div>
              {/* Back side (Winged Guardians - Page 7) */}
              <div className="back-side paper">
                <img className="full-page-img" src={pegasusImg} alt="Chapter 4" referrerPolicy="no-referrer" />
                <div className="story-text-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[3].chapterTitle} />
                    <FloatingText text={stories[3].body} />
                  </div>
                </div>
                <div className="page-number">7</div>
              </div>
            </div>

            {/* PAGE 4 (Mother Goddess & Back Cover) */}
            <div 
              className={`page ${flippedPages[4] ? 'flipped' : ''}`} 
              onClick={() => handlePageClick(4)}
              style={{ 
                zIndex: transitioningPageIndex === 4 ? 10 : zIndices[4],
                pointerEvents: (activeForwardIndex === 4 || activeForwardIndex === 5) ? 'auto' : 'none'
              }}
            >
              {/* Front side - Page 8 */}
              <div className="front-side paper">
                <img className="full-page-img" src={natureImg} alt="Chapter 5" referrerPolicy="no-referrer" />
                <div className="story-text-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MysticTitle title={stories[4].chapterTitle} />
                    <FloatingText text={stories[4].body} />
                  </div>
                </div>
                <div className="page-number">8</div>
              </div>
              {/* Back side (Hard Cover Back / Ending) */}
              <div className="back-side paper relative">
                <img className="full-page-img" src={endingCoverImg} alt="Ending Cover" referrerPolicy="no-referrer" />
                <div className="story-text-overlay">
                  <div className="w-full my-auto flex flex-col items-center">
                    <MagicLights />
                    <MysticTitle title={t.endText} />
                    <FloatingText text={t.endP} />
                    <div className="w-12 h-px bg-[#d4af37]/30 my-4 relative z-10"></div>
                    <p className="font-mystic text-xs md:text-sm tracking-[0.25em] text-center uppercase text-[#e5c158] relative z-10" style={{ textShadow: '0 1px 2px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,1), 0 0 12px rgba(229,193,88,0.5)' }}>
                      Mythos Realm
                    </p>
                    <p className="text-[#d4af37]/60 text-[10px] mt-1 font-serif-playfair text-center relative z-10">
                      {t.creator}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Dynamic Footer (Explicitly matches your requested string) */}
      <footer className="relative z-10 border-t border-[#d4af37]/10 bg-black/50 py-8 px-6 text-center text-sm font-serif-playfair">
        <p className="text-[#d4af37]">{t.footerText}</p>
      </footer>
    </div>
  );
}
