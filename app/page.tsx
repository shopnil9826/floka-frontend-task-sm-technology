import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Portfolio } from '@/components/portfolio';
import { Testimonials } from '@/components/testimonials';
import { Team } from '@/components/team';
import { Awards } from '@/components/awards';
import { BlogFAQ } from '@/components/blog-faq';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <Awards />
      <Team />
      <BlogFAQ />
      <Contact />
      <Footer />
    </main>
  );
}
