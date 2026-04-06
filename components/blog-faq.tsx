'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export function BlogFAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Design',
      excerpt: 'Exploring emerging trends and technologies shaping the digital landscape.',
      date: 'March 15, 2024',
      category: 'Design',
      image: '/images/blog-1.jpg',
    },
    {
      id: 2,
      title: 'Building Accessible Websites',
      excerpt: 'A comprehensive guide to creating inclusive digital experiences.',
      date: 'March 8, 2024',
      category: 'Accessibility',
      image: '/images/blog-2.jpg',
    },
    {
      id: 3,
      title: 'User Research Best Practices',
      excerpt: 'How to conduct effective research that drives design decisions.',
      date: 'March 1, 2024',
      category: 'Research',
      image: '/images/blog-3.jpg',
    },
    {
      id: 4,
      title: 'Responsive Design Strategies',
      excerpt: 'Creating seamless experiences across all devices and screen sizes.',
      date: 'February 22, 2024',
      category: 'Development',
      image: '/images/blog-4.jpg',
    },
    {
      id: 5,
      title: 'Brand Strategy Essentials',
      excerpt: 'Building a strong brand identity that stands out in the market.',
      date: 'February 15, 2024',
      category: 'Strategy',
      image: '/images/blog-5.jpg',
    },
    {
      id: 6,
      title: 'Performance Optimization Tips',
      excerpt: 'Techniques to improve website speed and user experience.',
      date: 'February 8, 2024',
      category: 'Development',
      image: '/images/blog-6.jpg',
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'What services does Floka offer?',
      answer:
        'We provide comprehensive digital design and development services including strategy consulting, UI/UX design, web development, and branding. Our approach is tailored to meet each client\'s unique needs and goals.',
    },
    {
      id: 2,
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary depending on scope and complexity. Most projects range from 2-6 months. We discuss timeline expectations during the initial consultation and provide detailed project schedules.',
    },
    {
      id: 3,
      question: 'What is your design process?',
      answer:
        'Our process includes discovery, strategy, design, development, testing, and launch phases. We maintain open communication throughout and involve clients at key milestones to ensure alignment with their vision.',
    },
    {
      id: 4,
      question: 'Do you work with startups?',
      answer:
        'Absolutely! We love working with startups and understand their unique needs and budget constraints. We\'ve helped numerous startups launch successful digital products and brands.',
    },
    {
      id: 5,
      question: 'What technologies do you use?',
      answer:
        'We work with modern, scalable technologies including Next.js, React, TypeScript, Tailwind CSS, and various backend solutions. We choose the right tech stack based on project requirements.',
    },
  ];

  return (
    <section className="w-full bg-background">
      {/* Blog Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">Latest Insights</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group cursor-pointer overflow-hidden rounded-lg"
            >
              <div className="relative h-48 overflow-hidden bg-muted mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:opacity-60 transition-opacity">
                  {post.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{post.excerpt}</p>
                <a href="#" className="inline-block text-sm font-medium text-foreground hover:opacity-60 transition-opacity">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-border rounded-lg overflow-hidden transition-colors hover:border-foreground/40"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFAQ === faq.id && (
                <div className="px-6 py-4 bg-muted/30 border-t border-border">
                  <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
