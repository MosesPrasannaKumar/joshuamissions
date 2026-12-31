import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Quote, Play, Music, FileText, ChevronRight, Youtube, Church, HandHeart, Heart, Sparkles, Users, MapPin } from 'lucide-react';
import { Page } from '../types';
import { MINISTRIES, UPCOMING_EVENTS, LATEST_SERMONS } from '../constants';
import { fetchLatestVideos, YouTubeVideo } from '../services/youtubeService';

interface HomePageProps {
  navigate: (page: Page) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideos = async () => {
      try {
        const timestamp = Date.now();
        const response = await fetch(`/api/youtube/latest?t=${timestamp}`, { cache: 'no-store' });
        if (response.ok) {
          const latest = await response.json();
          if (latest.length > 0) {
            setVideos(latest);
          }
        } else {
          const latest = await fetchLatestVideos();
          if (latest.length > 0) {
            setVideos(latest);
          }
        }
      } catch (error) {
        console.error("Error loading videos:", error);
        const latest = await fetchLatestVideos();
        if (latest.length > 0) {
          setVideos(latest);
        }
      } finally {
        setLoading(false);
      }
    };
    loadVideos();
  }, []);

  const displaySermons = videos.length > 0 ? videos.slice(0, 3) : LATEST_SERMONS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1920"
            alt="Worship"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <span className="inline-block text-secondary font-bold uppercase tracking-[0.3em] text-xl mb-6">Joshua Missions</span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl text-warm-white font-serif leading-tight mb-8 text-center w-full">
              Inheriting <br />
              <span className="italic text-secondary">The Promises.</span>
            </h1>
            <p className="text-lg md:text-xl text-warm-white/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed text-center">
              Joshua Missions Church is dedicated to prayer, spiritual growth, and community transformation through the love of Christ.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
              <button
                onClick={() => navigate('contact')}
                className="w-full md:w-auto bg-secondary text-primary px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer"
              >
                Join Worship
              </button>

              <div className="hidden md:block w-px h-10 bg-gradient-to-b from-secondary/50 to-transparent self-center"></div>

              <button
                onClick={() => navigate('sermons')}
                className="w-full md:w-auto border border-warm-white/30 text-warm-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-warm-white/10 transition-all cursor-pointer"
              >
                View Sermons
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?auto=format&fit=crop&q=80&w=1200"
                  alt="Community"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-primary p-6 md:p-10 rounded-2xl shadow-2xl">
                <p className="text-secondary font-serif text-3xl md:text-4xl font-bold mb-2">Est.</p>
                <p className="text-warm-white/60 uppercase tracking-widest text-[10px] md:text-xs">April 2025</p>
              </div>
            </div>
            <div className="text-center lg:text-left">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">A New Vision of Faith and Compassion</h2>
              <p className="text-primary/70 text-lg leading-relaxed mb-8">
                Joshua Missions Trust was founded with a singular vision: to be a beacon of hope in a world that needs the light of Christ. What started as a small prayer gathering has grown into a vibrant community dedicated to spiritual excellence and social impact.
              </p>
              <button
                onClick={() => navigate('about')}
                className="group flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-sm hover:text-secondary transition-colors mx-auto lg:mx-0"
              >
                Learn More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Worship Schedule */}
      <section className="py-24 bg-accent-beige">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-14 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Gather With Us</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary">Weekly Worship Schedule</h2>
            </div>
            <div className="flex items-center gap-2 text-primary/60 text-xs font-bold uppercase tracking-widest">
              <MapPin className="w-4 h-4 text-secondary shrink-0" />
              <span>Ashok Nagar, Chennai</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Sunday Worship Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 bg-primary text-warm-white rounded-3xl p-8 md:p-10 relative overflow-hidden flex flex-col justify-between shadow-xl group"
            >
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1000"
                  alt="Sunday Worship"
                  className="w-full h-full object-cover opacity-45 blur-[4px] scale-110 transition-all duration-700 group-hover:blur-[2px] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-primary/65 via-primary/75 to-primary/95"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-10">
                  <span className="bg-secondary/20 text-secondary border border-secondary/30 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                    Main Service · Weekly
                  </span>
                  <div className="w-12 h-12 rounded-full bg-warm-white/10 border border-warm-white/15 flex items-center justify-center shrink-0">
                    <Church className="w-6 h-6 text-secondary" />
                  </div>
                </div>

                <h3 className="font-serif text-4xl md:text-5xl text-warm-white mb-4 leading-tight">
                  Sunday <span className="italic text-secondary">Worship</span>
                </h3>
                <p className="text-warm-white/75 text-base leading-relaxed mb-8 max-w-md">
                  Main service with worship and the Word. Join any of our three morning gatherings.
                </p>

                <div className="grid grid-cols-3 gap-3 mb-10">
                  {['5:00 AM', '7:00 AM', '9:00 AM'].map((time) => (
                    <div
                      key={time}
                      className="bg-warm-white/10 backdrop-blur-sm border border-secondary/30 rounded-2xl py-3.5 px-2 text-center"
                    >
                      <Clock className="w-3.5 h-3.5 text-secondary mx-auto mb-1.5" />
                      <span className="text-warm-white font-bold text-xs sm:text-sm tracking-wide whitespace-nowrap">
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-6 border-t border-warm-white/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 bg-secondary text-primary px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-warm-white transition-colors cursor-pointer"
                >
                  Plan Your Visit <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="text-warm-white/70 hover:text-secondary text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Directions
                </button>
              </div>
            </motion.div>

            {/* Other Regular Gatherings */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Daily Prayer',
                  frequency: 'Daily',
                  time: 'Mon–Fri · 5:00 AM',
                  desc: 'Early Morning Prayer & Praise.',
                  icon: HandHeart,
                  image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&q=80&w=900',
                },
                {
                  title: 'Daily Worship',
                  frequency: 'Daily',
                  time: 'Mon–Fri · 7:00 PM',
                  desc: 'Evening Praise & Worship.',
                  icon: Music,
                  image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=900',
                },
                {
                  title: 'Mizpah Fasting Prayer',
                  frequency: 'Weekly',
                  time: 'Friday · 10:30 AM',
                  desc: 'A day of seeking God with fasting.',
                  icon: Heart,
                  image: 'https://images.unsplash.com/photo-1548625361-195fe5772df8?auto=format&fit=crop&q=80&w=900',
                },
                {
                  title: 'Youth Meeting',
                  frequency: 'Monthly',
                  time: '2nd Sunday · 5:30 PM',
                  desc: 'Leading the Generations into God.',
                  icon: Users,
                  image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=900',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="group relative overflow-hidden bg-warm-white p-7 rounded-3xl border border-primary/5 hover:border-secondary/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-55 blur-[5px] scale-110 transition-all duration-700 group-hover:blur-[2px] group-hover:scale-105 group-hover:opacity-65"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-warm-white/85 via-warm-white/78 to-warm-white/90 group-hover:from-warm-white/78 group-hover:via-warm-white/70 group-hover:to-warm-white/85 transition-all duration-500 pointer-events-none"></div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="bg-secondary/15 backdrop-blur-sm text-secondary px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                        {item.frequency}
                      </span>
                      <div className="w-11 h-11 bg-warm-white/80 backdrop-blur-sm group-hover:bg-primary rounded-2xl flex items-center justify-center transition-colors duration-300 shadow-sm">
                        <item.icon className="w-5 h-5 text-secondary transition-colors duration-300" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-primary/70 text-sm leading-relaxed mb-6">{item.desc}</p>
                  </div>
                  <div className="relative z-10 pt-4 border-t border-primary/10 flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.time}</span>
                  </div>
                </motion.div>
              ))}

              {/* Featured Monthly Promise Service */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="sm:col-span-2 group relative overflow-hidden bg-warm-white p-7 md:p-8 rounded-3xl border border-secondary/35 hover:border-secondary shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?auto=format&fit=crop&q=80&w=1000"
                    alt="Promise Service"
                    className="w-full h-full object-cover opacity-50 blur-[5px] scale-110 transition-all duration-700 group-hover:blur-[2px] group-hover:scale-105 group-hover:opacity-60"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-warm-white/90 via-warm-white/80 to-accent-beige/85 group-hover:from-warm-white/82 group-hover:via-warm-white/72 group-hover:to-accent-beige/78 transition-all duration-500 pointer-events-none"></div>

                <div className="relative z-10 flex items-start sm:items-center gap-5">
                  <div className="w-14 h-14 bg-warm-white/80 backdrop-blur-sm group-hover:bg-primary rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 shadow-sm">
                    <Sparkles className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="bg-primary text-warm-white px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                        Monthly Special
                      </span>
                      <span className="text-secondary font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> 1st of Every Month · 5:00 AM
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-1 group-hover:text-secondary transition-colors">
                      Promise Service
                    </h3>
                    <p className="text-primary/70 text-sm leading-relaxed">
                      Promise of God with Communion.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('contact')}
                  className="relative z-10 inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:text-secondary transition-colors shrink-0 cursor-pointer self-start sm:self-center"
                >
                  Join Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries Preview */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Ministries</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary">Engaging Every Generation</h2>
            </div>
            <button
              onClick={() => navigate('ministries')}
              className="bg-primary text-warm-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-secondary transition-colors"
            >
              View All Ministries
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MINISTRIES.slice(0, 3).map((m, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src={`${i === 0 ? 'https://images.unsplash.com/photo-1507692049790-de58290a4334' : i === 1 ? 'https://images.unsplash.com/photo-1523240795612-9a054b0db644' : 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c'}?auto=format&fit=crop&q=80&w=800`}
                  alt={m.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex flex-col">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <h3 className="text-2xl font-serif text-warm-white mb-1">{m.title}</h3>
                      <p className="text-warm-white/70 text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 max-h-0 group-hover:max-h-32 group-hover:mb-4 overflow-hidden">
                        {m.description}
                      </p>
                    </div>
                    <button className="text-secondary font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                      Learn More <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact / Storytelling */}
      <section className="py-24 bg-primary text-warm-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 -skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-[1440px] mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="text-center lg:text-left">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Social Impact</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Beyond the Walls: <br /><span className="italic text-secondary">Our Mission in Action</span></h2>
              <div className="space-y-8 text-left">
                {[
                  { title: 'Charity & Aid', desc: 'Providing essential resources to families in need across the region.' },
                  { title: 'Food Support', desc: 'Occasionally serving nutritious meals to the homeless.' },
                  { title: 'Prayer Support', desc: 'A 24/7 prayer line offering spiritual comfort and guidance.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center shrink-0">
                      <span className="text-secondary font-serif text-xl italic">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-serif font-bold mb-2">{item.title}</h4>
                      <p className="text-warm-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mt-12 lg:mt-0">
              <div className="aspect-square max-w-md mx-auto rounded-full overflow-hidden border-8 border-warm-white/10 p-4">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200"
                  alt="Impact"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="absolute top-1/2 -left-4 md:-left-10 bg-warm-white text-primary p-6 md:p-8 rounded-2xl shadow-2xl max-w-[200px] md:max-w-xs transform -translate-y-1/2">
                <Quote className="w-6 h-6 md:w-8 md:h-8 text-secondary mb-4" />
                <p className="font-serif italic text-sm md:text-lg mb-4">"Joshua Missions didn't just give me food; they gave me a family and a reason to hope again."</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-primary/40">— Community Member</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sermons Preview */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Spiritual Nourishment</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary">Latest Sermons</h2>
            </div>
            <button
              onClick={() => navigate('sermons')}
              className="bg-primary text-warm-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-secondary transition-colors"
            >
              View All Sermons
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displaySermons.map((sermon) => (
              <div
                key={sermon.id}
                className="group cursor-pointer"
                onClick={() => sermon.type === 'video' && window.open(`https://www.youtube.com/watch?v=${sermon.id}`, '_blank')}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6">
                  <img
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-warm-white rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                      {sermon.type === 'video' ? <Play className="w-5 h-5 text-primary fill-primary" /> : <Music className="w-5 h-5 text-primary" />}
                    </div>
                  </div>
                  {sermon.isLive && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 animate-pulse">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div> LIVE
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-secondary text-[10px] font-bold uppercase tracking-widest mb-2 block">{sermon.date}</span>
                  <h3 className="text-xl font-serif text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-tight">{sermon.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent-beige">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="bg-primary rounded-3xl md:rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-20">
              <img src="https://images.unsplash.com/photo-1548625361-195fe5772df8?auto=format&fit=crop&q=80&w=1200" alt="Pattern" className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif text-warm-white mb-8">Ready to Start Your Journey?</h2>
              <p className="text-warm-white/70 text-lg mb-12 max-w-2xl mx-auto">
                Whether you're looking for a church home, need prayer, or want to support our mission, we'd love to connect with you.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button onClick={() => navigate('contact')} className="bg-secondary text-primary px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-warm-white transition-colors">Visit Us</button>
                <button onClick={() => navigate('donate')} className="border border-warm-white/30 text-warm-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-warm-white/10 transition-colors">Support Us</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
