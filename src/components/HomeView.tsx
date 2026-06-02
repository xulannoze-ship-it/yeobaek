/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { i18n, Language } from '../i18n';

interface HomeViewProps {
  onExploreMenu: () => void;
  onReadJournal?: () => void;
  language: Language;
}

export default function HomeView({ onExploreMenu, onReadJournal, language }: HomeViewProps) {
  const t = i18n[language];

  // Forms and Feedback States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactStatus, setContactStatus] = useState<null | 'success'>(null);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<null | 'success'>(null);

  const galleryImages = [
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT0EUblJPw4qYSqcTNRxBh5w1lJdJPgnsgikqiQG7dqvQM81MxR8pBRvWXnw7HysxSzswucdJiMi1EpYZa6HIoKRRiLNLnUA9K1wMoFNfbz5t1hoGQ-SpId5sN_Tystcv1KKQpCCuH0Dqp2qZX0kokOGif4uVxoXp1HHCL1jWPAqqKhxVy4uRhrpISjm00bDWx23CBi74lLry-_a832kS7pbaz_SDQG0o_lPHyewLbY1kYXt1-1AMg8RDVLN_d1rytjDXkrieVWDA',
      alt: 'Minimalist wall sconce lighting up a textured plaster wall'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcIsgV21ypbbOQMMwpMqQf_OizJjI4ia62UwqhRxnQ5E669lLISGWyUKfLOIGNIKtKWBfG8UzbFJ0qaht1A2C2vynq-au7_7FU7NPeXBCF3z7FDIpErUfK3eZiiZFnQfKRbsE0VtG00EcrH-p7WL5lp0s659JOB2dj5ZGCtUg6TgdJi_9ky9E5YI2CLOq94_x42x-Zz4tARh3Z_HxqJ5bAJ-uL0cejLEGZEsejpghYU-On7vtb6OxhM5QBC94IZ1wApnKGWf58eU4',
      alt: 'Minimalist pastry on a white ceramic plate with crisp shadows'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoacsJdXqYmyxXsOpm4v8C2YZhfemh0xt6sYOvJ0uXUxiSDl8pQ3peu0Q9zoF5ADOKDilG2pF1rMPuECKYjOOwL637ldhU_2HVoFVjFIMJWM4cynum_1qItJ97fE40NhvlgtCcZEfDDfFt_bR0AYXdjjmS2F6JD-UbdVvoSrGjfqT6jg47wzPbG8HKMDyR67l63eHjcIqUIPLIeykszwbh2ji7foIUESh6IatVh0HarTqDBakCKNNFsfH8-GLnRPcWwpYfopPPJw8',
      alt: 'Sleek pour-over coffee station with kettles and carafes'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFz4IZraD7gN3D319_iw43n9Z5NNqBCJXIXQzqZe2rCHnPCjNvK-GhchMiEj3ugfvXmnHnxjB8Bvn-CqXD_6HYcadWk8nNBHsamkhFG695zCku67cLCNvk8nZ8RcAn3FYgnKxLoGVsVdqziDotx5pX5FE0erZsVG_u9jCfbeSgsT3VwaP_Cs-bHYSjPqRa3xYjx7APODWhYwyNHFOmKaccGb8jaeEgRyJTC7xvveHXp_iHuZY-hhZEVvhHQFd7BO4-mE12VvBEUM4',
      alt: 'Minimalist sliding wood frame glass entry doors'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8HyGY9DbnL8O4GIwEejlPxwmZwmGWq4t3n6XWFcQUXvCuSyc3EbGTQ5sLlac2yuq4fUilmpmSehHI8mYmuPpSNEZskJ2aGvLttSz3kHOBuG7SFQmsbcucO0U3_jJEYzsbfBvHB8SvLI9SHDOpd9DMLJQaDUHfwoa2wcsxMOZv6EamRUyA-zukSXjSD1mzb_DsPqu0zz5ThTuKRvMaB7ZCl4g64MvOjCmH_jH-VYmxL6Tn7DDedsS3AnDlhnUnnDb3a_8KCUdHm3g',
      alt: 'Linen coffee table with plant and design books'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlQu519aNqyHS6O2b69Op2ft9ZKfjKuM8l0ljGKz9rUWQUyUGHp8A-dEyv7gUeb5qMXWLpwK3R-HyOfJiufJoxXEnpR7WtjCPe_zkiQ_vP2elqB4sTxguVF2S8RqvZjAFMp9_LdfxKHKfZBSWvxn9uB_RHM5aoq9m1yCam6AZcemKjRz6TT_Xlc1XM0zFZnpcF9rVuhV8VMb--X3YI78Spx7MIYgpAESKcOzLS5XcqAtHKt_sv2bL4cM9Rj-gn4pi7j8v64cTpSPg',
      alt: 'Ethereal linen curtains blowing in the wind'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLTTLL_QI2gqKUdGCwWEBT1QpDuBgpbee32lSU_ogbRR5rhtjO7C4w_N-ADA52Y4W1c68UEqqM1ZrtAsZRNBySzJIz7UCSmtt7-d34OIoLSMdTi5fmMEE_W7QsGKtjk2Z-LSc50pKdhQjRzvtxUay6Hl1OVOQkJSWXOrW2ULmsQP7JsebipqWug66mxVV_56cKLUCSwbs7L2hMC8KAcMDkWeKg7xZLoEODcbdbrbwYbv8v8jRJSejri5apP1VrtYaGVrnB7CMrpyI',
      alt: 'Artisanal tea blends in labeled glass jars on a shelf'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0OTz6VArSmGAJS3AX6yc800Ulr2SdPmxy3RHLWCQPxIYihcASB9y351ZgH5j7DGmm316OJjWWs61zP3MlBYA3LBzUqcLOY8CIfMg4wqGiMcZPrDVWLTBuzoQx2b3rE_ZG2bR5frlbygE-Pg0NGtpEHSq4foeOfKkCMprVDSWLWkpaD5Iqy1_RGRi8p2QkkbNZl0Cj0ldyPsYLEGVHVjO1LOyvbUphhG8ffR_lEDtVvRTVBb3fq3THC0EiQZxWDGofJjQUykCCqeM',
      alt: 'Cafe exterior at dusk with blue twilight sky reflection'
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYoEyyP6yEQqAQkgR9IvN3diMSotSxaZU9dGiC4L8p0Jeim79GxtT_hIzk6qYls5YDP9xlFs3Hw31HP7J0Pc-UTol12SkRkF3LhLyOEOKqf0WF9860zQpGlXsHhku1ozcMFQsVn_zaVP9r_GXFZgcHM7gB_sNpa9raD167u1SZgtU6jh7GjuIULkdbH9S2MdVpRqqmZKWGThKxLZk_4zYCY77v5TAyUgzFfEX2p0oCeWTKTaCURRSsRZJ0w3X49O99sGX3XdlbsmE',
      alt: 'Barista hands carefully pouring milk latte art'
    }
  ];

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactStatus('success');
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    setTimeout(() => setContactStatus(null), 6000);
  };

  const handleNewsSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNewsStatus('success');
    setNewsEmail('');
    setTimeout(() => setNewsStatus(null), 5000);
  };

  return (
    <div id="home-view" className="bg-background">
      {/* 1. HERO SECTION */}
      <section id="story-hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover grayscale-[20%] opacity-40"
            alt="Serene minimalist cafe bathroom reflecting stone, water and light qualities"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY0csF-JA96r5NzJR0ge74Lc31Zxw2KwQ7swlmbaChAOBuINBQzi_IOZ4WDsfv0ej8Ss9MTy6NeNzzomilJKPn8SF_kBSUvoPB7DyyxwfHcT0J2wFlUSBum3sYu01xoTSmH5fGf3K234NxbaSm-rF_RHqJtI-nlGj_ITnnCioO2wY7d8aXgx_wyew26hyl6afUhQA0kj9OkgZacCWq6Ql02Yb2R6KvGovk9dS157r2MsgTRCR3oSCM4hHk3ttjvQL3DF9EQtiHof8"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-background/50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
        </div>

        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase font-bold text-primary mb-5 block">
            {t.heroSubtitle}
          </span>
          <h1 className="eb-garamond font-normal leading-tight text-5xl sm:text-7xl md:text-8xl text-on-background mb-8 tracking-[0.2em] select-none uppercase">
            {t.heroTitle}
          </h1>
          <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl mx-auto mb-10 leading-[2] tracking-wider uppercase font-light">
            {t.heroDescription}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              id="hero-explore-btn-bilingual"
              onClick={onExploreMenu}
              className="w-full sm:w-auto bg-primary text-background px-8 py-4 rounded font-sans text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-on-background hover:text-background transition-all duration-300 shadow cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.heroCtaMenu}
            </motion.button>
            <motion.button
              id="hero-journal-btn-bilingual"
              onClick={onReadJournal || onExploreMenu}
              className="w-full sm:w-auto bg-transparent border border-outline text-on-background hover:text-primary hover:border-primary px-8 py-4 rounded font-sans text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.heroCtaJournal}
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section id="section-about" className="py-28 px-4 sm:px-12 max-w-[1240px] mx-auto border-t border-outline-variant/10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="space-y-2">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block">
                {t.aboutSub}
              </span>
              <h2 className="eb-garamond text-4xl sm:text-5xl font-light text-on-background tracking-wider">
                {t.aboutTitle}
              </h2>
            </div>
            
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed tracking-wider font-light">
              {t.aboutDesc1}
            </p>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed tracking-wider font-light">
              {t.aboutDesc2}
            </p>

            {/* Micro-Badges displaying modern aesthetics */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-outline/10">
              <div className="flex flex-col gap-1">
                <span className="material-symbols-outlined text-primary text-[20px]">villa</span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface">
                  {t.badgeSpace}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="material-symbols-outlined text-primary text-[20px]">palette</span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface">
                  {t.badgeArtisan}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="material-symbols-outlined text-primary text-[20px]">filter_vintage</span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface">
                  {t.badgeSilent}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="aspect-[16/10] bg-surface-container relative overflow-hidden rounded border border-outline/10">
              <img
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 opacity-90"
                alt="Unglazed clean white ceramic cup filled with hot coffee over raw wooden board"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZAf9FD4BD7VYERsNWczSK20caDxf4z_e8wvb-GgaKp4tMi9N8IUAk71JsZpd3XIq7ovEAC7lWQm92h_9iWkq-3mAwSJ0OT3SNqmcRjBhLXdcFMxchhfar768V4r_iRJ0XZEsJ5C9jDnPbDWV9K6PhYm-j1i8d1jHXpU1D7Wb1hKcyAa7aFOYUeYuzp3UbNIju7w8NhFRop6knvr-uPXPBmbfWeSBpp8HegGWJNBU7nfP-tBjDz2p9rHtfEc71DRF9UEryaKX5nb0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm border border-outline/10 px-3 py-1.5 rounded">
                <span className="font-mono text-[9px] tracking-widest text-outline uppercase">
                  37.545° N, 127.056° E
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. GALLERY SECTION */}
      <section id="section-gallery" className="py-28 bg-surface-container/30 border-t border-b border-outline-variant/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-12 mb-16">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
            {t.navGallery}
          </span>
          <h2 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
            {t.galleryTitle}
          </h2>
          <p className="font-sans text-xs text-on-surface-variant font-light tracking-wide mt-2">
            {t.gallerySub}
          </p>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.slice(0, 6).map((img, idx) => (
              <motion.div
                key={idx}
                className="aspect-square bg-surface overflow-hidden group rounded border border-outline/10 relative"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.08 }}
              >
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  alt={img.alt}
                  src={img.src}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex items-end">
                  <span className="font-sans text-[9px] font-bold tracking-widest text-on-background uppercase">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REVIEWS SECTION */}
      <section id="section-reviews" className="py-28 px-4 sm:px-12 max-w-[1240px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
            {t.navReviews}
          </span>
          <h2 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
            {t.reviewsTitle}
          </h2>
          <p className="font-sans text-xs text-on-surface-variant tracking-wide font-light mt-2">
            {t.reviewsSub}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { text: t.review1Text, author: t.review1Author },
            { text: t.review2Text, author: t.review2Author },
            { text: t.review3Text, author: t.review3Author }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-surface border border-outline/10 p-8 rounded flex flex-col justify-between hover:border-primary/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <div className="space-y-4">
                <span className="material-symbols-outlined text-primary text-[28px]">format_quote</span>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed tracking-wide font-light italic">
                  {item.text}
                </p>
              </div>
              <div className="pt-6 border-t border-outline-variant/10 mt-6 flex items-center justify-between">
                <span className="font-sans text-[10px] font-bold tracking-widest text-primary uppercase">
                  {item.author}
                </span>
                <div className="flex gap-0.5 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[12px] fill-current">star</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. LOCATION SECTION */}
      <section id="section-location" className="py-28 bg-surface-container/20 border-t border-b border-outline-variant/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-12">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content Column */}
            <motion.div
              className="lg:col-span-5 space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
                  {t.navLocation}
                </span>
                <h2 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
                  {t.locationTitle}
                </h2>
                <p className="font-sans text-xs text-on-surface-variant font-light tracking-wide mt-2">
                  {t.locationSub}
                </p>
              </div>

              {/* Space details list */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">location_on</span>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-background mb-1">
                      {t.addressTitle}
                    </h4>
                    <p className="font-sans text-[11px] text-on-surface-variant font-light tracking-wider leading-relaxed">
                      {t.addressDesc}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">schedule</span>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-background mb-1">
                      {t.hoursTitle}
                    </h4>
                    <p className="font-sans text-[11px] text-on-surface-variant font-light tracking-wider leading-relaxed">
                      {t.hoursWeek}
                    </p>
                    <p className="font-sans text-[10px] text-outline mt-1 italic">
                      {t.hoursBreak}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">train</span>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-background mb-1">
                      {t.metroTitle}
                    </h4>
                    <p className="font-sans text-[11px] text-on-surface-variant font-light tracking-wider leading-relaxed">
                      {t.metroDesc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Artistic Map Container */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div className="bg-surface border border-outline/10 rounded-lg p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between aspect-[16/11]">
                
                {/* Visual grid texture of map placeholder */}
                <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 pointer-events-none opacity-[0.03] border-collapse">
                  {[...Array(48)].map((_, i) => (
                    <div key={i} className="border border-on-background" />
                  ))}
                </div>

                {/* Simulated map route and text */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-primary uppercase block">
                        Seongsu Central-District Grid
                      </span>
                      <span className="font-mono text-[9px] text-outline block">
                        COORD: 37°32'44.8"N 127°03'21.6"E
                      </span>
                    </div>
                    <span className="bg-primary/10 border border-primary/20 rounded px-2.5 py-1 text-[9px] font-mono text-primary font-bold tracking-widest uppercase">
                      Yeobaek Area
                    </span>
                  </div>

                  {/* Visual blueprint graphics illustrating directions */}
                  <div className="my-6 border-y border-outline-variant/10 py-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full border border-primary flex items-center justify-center font-mono text-[9px] text-primary">S</span>
                      <span className="font-sans text-[10px] text-on-surface-variant uppercase tracking-widest">
                        Metro Line 2 - Seongsu Station (성수역)
                      </span>
                    </div>
                    
                    <div className="pl-2.5 border-l border-dashed border-primary/50 py-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline" />
                        <span className="font-sans text-[9px] text-outline uppercase tracking-wider">
                          Leave Exit 3 • Walk South-East
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="font-sans text-[9px] text-primary uppercase font-bold tracking-widest">
                          YEOBAEK SANCTUARY [여백]
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[9px] font-mono text-outline">
                    <span>GRID SCALE: 1:250m</span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse inline-block" />
                      Live Station Access
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="section-contact" className="py-28 px-4 sm:px-12 max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary block mb-2">
            Inquire
          </span>
          <h2 className="eb-garamond text-4xl font-light text-on-background tracking-wider">
            {t.contactTitle}
          </h2>
          <p className="font-sans text-xs text-on-surface-variant tracking-wide font-light mt-2">
            {t.contactSub}
          </p>
        </div>

        {contactStatus === 'success' ? (
          <motion.div
            className="bg-primary/5 border border-primary/20 p-8 rounded-lg text-center space-y-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="material-symbols-outlined text-primary text-[48px]">mail</span>
            <p className="font-sans text-xs sm:text-sm text-on-background uppercase tracking-widest leading-relaxed">
              {t.contactSuccess}
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                  {t.contactName}
                </label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-on-background text-sm py-2 outline-none tracking-wider text-on-background transition-colors font-light"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                  {t.contactEmail}
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-on-background text-sm py-2 outline-none tracking-wider text-on-background transition-colors font-light"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-outline mb-2">
                {t.contactMsg}
              </label>
              <textarea
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                rows={4}
                className="bg-transparent border-b border-outline focus:border-on-background text-sm py-2 resize-none outline-none tracking-wider text-on-background transition-colors font-light"
                required
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                id="contact-form-submit"
                className="w-full sm:w-auto bg-on-background text-background hover:bg-primary px-10 py-4 rounded font-sans text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer shadow-md"
              >
                {t.contactSubmit}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Newsletter Gazette footer section */}
      <section id="section-newsletter" className="py-24 bg-surface border-t border-outline-variant/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="eb-garamond text-3xl font-light text-on-background tracking-wider">
            {t.newsletterTitle}
          </h2>
          <p className="font-sans text-xs text-on-surface-variant font-light max-w-xl mx-auto leading-relaxed tracking-wider">
            {t.newsletterSub}
          </p>

          {newsStatus === 'success' ? (
            <motion.p
              id="news-success-notice"
              className="font-sans text-xs text-primary font-bold tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {t.newsletterSuccess}
            </motion.p>
          ) : (
            <form
              onSubmit={handleNewsSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto pt-4"
            >
              <div className="flex-grow">
                <input
                  className="w-full bg-transparent border-b border-outline focus:border-on-background px-2 py-3 font-sans text-[10px] uppercase tracking-widest placeholder:text-outline-variant outline-none transition-all text-on-background"
                  placeholder={t.newsletterPlaceholder}
                  type="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                id="newsletter-submit-btn"
                className="bg-on-background text-background px-8 py-3 rounded font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-tertiary transition-colors duration-300 cursor-pointer shadow"
              >
                {t.newsletterJoin}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
