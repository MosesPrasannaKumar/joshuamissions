import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ArrowRight } from 'lucide-react';
import { Page, Testimonial } from '../types';
import { TESTIMONIALS } from '../constants';

interface TestimonialsPageProps {
  navigate: (page: Page) => void;
}

const CATEGORIES: Array<'All' | Testimonial['category']> = [
  'All',
  'Prayer',
  'Healing',
  'Family',
  'Community',
  'Youth',
];

const getInitials = (name: string) => {
  const parts = name
    .replace(/&/g, ' ')
    .split(/\s+/)
    .filter((part) => part.length > 0 && !part.endsWith('.'));
  if (parts.length === 0) return name.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ navigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Testimonial['category']>('All');

  const filteredTestimonials =
    selectedCategory === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">
            Stories of Faith
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-primary mb-8">
            Testimonials
          </h1>
          <p className="text-primary/60 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Read real-life stories of hope, answered prayer, healing, and transformation from people whose lives have been touched through Joshua Missions.
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </div>

        {/* Scripture Banner */}
        <div className="bg-primary text-warm-white rounded-3xl md:rounded-[3rem] p-8 md:p-14 text-center relative overflow-hidden mb-16 shadow-xl">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 -skew-x-12 transform translate-x-1/3"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <Quote className="w-8 h-8 md:w-10 md:h-10 text-secondary mx-auto mb-6" />
            <p className="font-serif italic text-xl md:text-3xl leading-relaxed mb-4">
              &ldquo;They triumphed over him by the blood of the Lamb and by the word of their testimony.&rdquo;
            </p>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-bold text-secondary">
              &mdash; Revelation 12:11
            </p>
          </div>
        </div>

        {/* Category Filters & Testimonials Grid */}
        {TESTIMONIALS.length > 0 ? (
          <>
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${isActive
                        ? 'bg-primary text-warm-white shadow-lg shadow-primary/20'
                        : 'bg-accent-beige text-primary/70 hover:bg-secondary/20 hover:text-primary'
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {filteredTestimonials.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
              >
                <AnimatePresence mode="popLayout">
                  {filteredTestimonials.map((testimonial, index) => (
                    <motion.article
                      key={testimonial.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-primary/5 flex flex-col justify-between card-hover"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="bg-secondary/10 text-secondary px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                            {testimonial.category}
                          </span>
                          <Quote className="w-6 h-6 text-secondary/40" />
                        </div>
                        <p className="font-serif italic text-lg md:text-xl text-primary leading-relaxed mb-8">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                      </div>

                      <div className="pt-6 border-t border-primary/10 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-accent-beige text-primary font-serif font-bold text-lg flex items-center justify-center shrink-0">
                          {getInitials(testimonial.name)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl font-bold text-primary leading-tight truncate">
                            {testimonial.name}
                          </h3>
                          <p className="text-primary/50 text-xs mt-0.5">{testimonial.role}</p>
                          <p className="text-secondary text-[10px] font-bold uppercase tracking-widest mt-1">
                            {testimonial.date}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="text-center py-16 px-6 bg-accent-beige/60 rounded-3xl border border-dashed border-primary/20 mb-20">
                <p className="text-primary/40 font-serif text-2xl italic mb-2">
                  No testimonies in this category yet.
                </p>
                <p className="text-primary/60 text-sm">
                  Select another category or check back soon.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 px-6 bg-accent-beige/60 rounded-3xl border border-dashed border-primary/20 mb-20">
            <p className="text-primary/40 font-serif text-2xl md:text-3xl italic mb-4">
              Testimonies coming soon.
            </p>
            <p className="text-primary/60 max-w-md mx-auto">
              We are gathering stories of God&rsquo;s faithfulness from our community. Please check back soon or share yours with us below.
            </p>
          </div>
        )}

        {/* Share Testimony CTA */}
        <div className="bg-accent-beige rounded-3xl md:rounded-[3rem] p-8 md:p-16 text-center border border-primary/5">
          <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-4 block">
            Has God Done Something Wonderful?
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">
            Share Your Testimony
          </h2>
          <p className="text-primary/60 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Your story can encourage someone who is waiting for a breakthrough today. Reach out to us and share how God has worked in your life through Joshua Missions.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="inline-flex items-center gap-3 bg-primary text-warm-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-all duration-300 cursor-pointer"
          >
            Share Your Story <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
