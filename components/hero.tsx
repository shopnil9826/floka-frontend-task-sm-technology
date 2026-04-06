import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden pt-16">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Creative professional with VR headset"
        fill
        className="object-cover"
        priority
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-balance">
                Floka
              </h1>
              <p className="text-lg md:text-xl text-gray-200 font-light max-w-md">
                Our experience in design innovation helps us create digital experiences worth doing
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-gray-100 rounded-none px-8 font-semibold"
              >
                Explore Works
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 rounded-none px-8 font-semibold"
              >
                Let&apos;s Talk
              </Button>
            </div>
          </div>

          {/* Right - Studio Info */}
          <div className="hidden lg:block text-white space-y-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-300 mb-3">Studio</p>
              <p className="text-5xl font-bold">25</p>
              <p className="text-gray-300 mt-2 leading-relaxed">Years of experience in digital design solutions</p>
            </div>
            <div className="pt-8 border-t border-white/20">
              <p className="text-xs uppercase tracking-widest text-gray-300 mb-4">Social</p>
              <div className="flex gap-6">
                <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm">Instagram</a>
                <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm">Dribbble</a>
                <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm">Behance</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
