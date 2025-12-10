import React from 'react';
import { MapPin, Phone, Star, Clock, ChevronRight, Quote, ArrowRight, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

// ==========================================
// 1. Schema
// ==========================================

export interface ThemeConfig {
  colors: {
    primary: string;    // 文字色 (Dark)
    secondary: string;  // 背景色 (Light)
    accent: string;     // アクセント (Gold)
  };
  fonts?: {
    heading: string; 
    body: string;
  };
}

export interface WebsiteData {
  meta: { title: string; description: string };
  theme: ThemeConfig;
  sections: any[];
}

// ==========================================
// 2. Animation Presets
// ==========================================

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1]as const } 
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8 } }
};

// ==========================================
// ★ New: Image Uploader Component (ReadOnly対応)
// ==========================================
const EditableImage = ({ src, alt, className, readOnly }: { src: string, alt: string, className?: string, readOnly?: boolean }) => {
  const [preview, setPreview] = React.useState(src);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    // 閲覧モードなら何もしない
    if (readOnly) return;
    
    e.stopPropagation(); 
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
    }
  };

  React.useEffect(() => {
    setPreview(src);
  }, [src]);

  return (
    <div className={`relative group ${!readOnly ? 'cursor-pointer' : ''} ${className}`} onClick={handleClick}>
      <img src={preview} alt={alt} className="w-full h-full object-cover" />
      
      {/* Upload Overlay (閲覧モードでは表示しない) */}
      {!readOnly && (
        <>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center z-20">
            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 bg-white/90 text-black px-4 py-2 rounded-full text-xs font-bold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              <Camera size={14} />
              <span>Change Photo</span>
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
        </>
      )}
    </div>
  );
};

// ==========================================
// 3. Components
// ==========================================

const UniversalHero = ({ data, theme, readOnly }: { data: any, theme: ThemeConfig, readOnly?: boolean }) => {
  const variant = data.variant || 'center'; 
  const fontHeading = theme.fonts?.heading || 'font-serif'; 
  const fontBody = theme.fonts?.body || 'font-sans';
  const imageUrl = data.image_url || data.img || data.hero_image;

  if (variant === 'split') {
    return (
      <section className="relative min-h-[90vh] flex items-center bg-[#0a0a0a] overflow-hidden">
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0 md:w-1/2 md:left-1/2 group"
        >
           {imageUrl && <EditableImage src={imageUrl} alt="Hero" className="w-full h-full" readOnly={readOnly} />}
           <div className="absolute inset-0 bg-black/20 md:hidden pointer-events-none"></div>
        </motion.div>
        
        {/* Text Side */}
        <div className="relative z-10 w-full md:w-1/2 px-8 md:px-16 py-20 flex flex-col justify-center h-full bg-[#1a1a1a]/90 md:bg-[#1a1a1a] text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>
            <p style={{ color: theme.colors.accent }} className="text-xs tracking-[0.3em] mb-6 uppercase font-bold">
              {data.sub_headline?.split('。')[0]}
            </p>
            <h1 className={`text-5xl md:text-7xl mb-8 leading-tight ${fontHeading}`}>
              {data.headline}
            </h1>
            <p className={`text-gray-400 text-sm md:text-base leading-loose mb-12 tracking-wide max-w-md ${fontBody}`}>
              {data.sub_headline}
            </p>
            <button 
              className="group flex items-center gap-4 text-sm tracking-[0.2em] transition-all hover:opacity-80"
              style={{ color: theme.colors.accent }}
            >
              EXPLORE MORE <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  // Variant: Center
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute inset-0 z-0 group"
      >
        {imageUrl && <EditableImage src={imageUrl} alt="Hero" className="w-full h-full grayscale-[30%]" readOnly={readOnly} />}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none"></div>
      </motion.div>
      
      <motion.div 
        {...fadeInUp}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto text-white pointer-events-none"
      >
        <p className="text-xs md:text-sm tracking-[0.4em] mb-8 opacity-80 uppercase font-light">
          {data.sub_headline && data.sub_headline.split('。')[0]}
        </p>
        <h1 className={`text-5xl md:text-8xl mb-8 leading-tight tracking-wide drop-shadow-2xl ${fontHeading}`}>
          {data.headline}
        </h1>
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent mx-auto opacity-50"></div>
      </motion.div>
    </section>
  );
};

const UniversalMenu = ({ data, theme, readOnly }: { data: any, theme: ThemeConfig, readOnly?: boolean }) => {
  const variant = data.variant || 'list';
  const fontHeading = theme.fonts?.heading || 'font-serif';
  const fontBody = theme.fonts?.body || 'font-sans';

  return (
    <section style={{ backgroundColor: theme.colors.secondary }} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-20">
          <h2 style={{ color: theme.colors.primary }} className={`text-3xl md:text-4xl tracking-widest mb-4 ${fontHeading}`}>
            {data.title}
          </h2>
          <div className="w-8 h-[1px] bg-gray-300 mx-auto"></div>
        </motion.div>
        
        {variant === 'grid' ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-x-8 gap-y-16"
          >
             {data.items.map((item: any, idx: number) => (
                <motion.div variants={staggerItem} key={idx} className="group">
                  <div className={`aspect-[4/3] overflow-hidden mb-6 relative bg-gray-100 shadow-lg ${!readOnly && 'cursor-pointer'}`}>
                    <EditableImage 
                      src={item.image_url || `https://source.unsplash.com/random/800x600?luxury,${idx}`} 
                      alt={item.name} 
                      className="w-full h-full"
                      readOnly={readOnly}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none"></div>
                  </div>
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 style={{ color: theme.colors.primary }} className={`text-lg tracking-wide group-hover:text-[var(--accent)] transition-colors ${fontHeading}`}>
                      {item.name}
                    </h3>
                    <span style={{ color: theme.colors.accent }} className="text-sm font-bold tracking-widest">{item.price}</span>
                  </div>
                  <p className={`text-xs text-gray-500 leading-relaxed tracking-wide ${fontBody}`}>{item.desc}</p>
                </motion.div>
             ))}
          </motion.div>
        ) : (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-12"
          >
            {data.items.map((item: any, idx: number) => (
              <motion.div variants={staggerItem} key={idx} className="group relative">
                <div className="flex justify-between items-baseline mb-2 relative z-10">
                  <h3 style={{ color: theme.colors.primary }} className={`text-xl tracking-wide ${fontHeading}`}>{item.name}</h3>
                  <div className="flex-grow mx-4 border-b border-gray-200 border-dotted relative top-[-4px]"></div>
                  <span style={{ color: theme.colors.accent }} className="text-lg font-medium">{item.price}</span>
                </div>
                <p className={`text-sm text-gray-500 font-light pl-1 ${fontBody}`}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

// ... Features, CTA, Voice, Access は変更なしだが、型エラーを防ぐため省略版も載せます ...
const UniversalFeatures = ({ data, theme }: { data: any, theme: ThemeConfig }) => {
  const fontHeading = theme.fonts?.heading || 'font-serif';
  const fontBody = theme.fonts?.body || 'font-sans';
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-16 text-center"
        >
          {(data.items || data.features).map((item: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 1 }}
              className="px-4"
            >
              <div className="mb-6 flex justify-center">
                <Star size={20} style={{ color: theme.colors.accent }} strokeWidth={1} />
              </div>
              <h3 style={{ color: theme.colors.primary }} className={`text-lg tracking-[0.2em] mb-6 uppercase ${fontHeading}`}>{item.title}</h3>
              <p className={`text-sm text-gray-500 leading-loose ${fontBody}`}>{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const UniversalCTA = ({ data, theme }: { data: any, theme: ThemeConfig }) => {
  const fontHeading = theme.fonts?.heading || 'font-serif';
  return (
    <section className="py-32 px-6 text-center" style={{backgroundColor: theme.colors.primary}}>
      <motion.div {...fadeInUp} className="max-w-2xl mx-auto">
        <h2 style={{color: theme.colors.secondary}} className={`text-4xl md:text-5xl mb-12 tracking-wide leading-tight ${fontHeading}`}>
          {data.headline}
        </h2>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ borderColor: theme.colors.accent, color: theme.colors.accent }}
          className="px-12 py-4 border text-sm tracking-[0.3em] hover:bg-white/10 transition-all duration-500"
        >
          {data.button_text}
        </motion.button>
      </motion.div>
    </section>
  );
};

const UniversalVoice = ({data}:any) => <div className="py-20 text-center"></div>;
const UniversalAccess = ({data}:any) => <div className="py-20 text-center"></div>;

// ==========================================
// 3. Main Engine
// ==========================================

export default function UniversalWebsiteEngine({ data, readOnly }: { data: WebsiteData, readOnly?: boolean }) {
  if (!data) return <div className="p-10 text-center">Loading...</div>;

  const { theme } = data;

  return (
    <div className="min-h-screen overflow-x-hidden"
         style={{ backgroundColor: theme.colors.secondary, color: theme.colors.primary }}>
      {data.sections.map((section, index) => {
        const type = section.type;
        switch (type) {
          case 'hero': return <UniversalHero key={index} data={section} theme={theme} readOnly={readOnly} />;
          case 'features': return <UniversalFeatures key={index} data={section} theme={theme} />;
          case 'menu': return <UniversalMenu key={index} data={section} theme={theme} readOnly={readOnly} />;
          case 'cta': return <UniversalCTA key={index} data={section} theme={theme} />;
          case 'voice': return <UniversalVoice key={index} data={section} theme={theme} />;
          case 'access': return <UniversalAccess key={index} data={section} theme={theme} />;
          default: return null; 
        }
      })}
      
      <footer className="py-12 text-center text-[10px] tracking-[0.3em] uppercase opacity-40">
        Designed by AI Architect
      </footer>
    </div>
  );
}