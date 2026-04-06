import Image from 'next/image';

export function Services() {
  const stats = [
    { label: 'Solutions', value: '100%' },
    { label: 'UI/UX', value: '90%' },
    { label: 'Strategy', value: '95%' },
  ];

  const expertise = [
    {
      title: 'UI/UX Design',
      description: 'Crafting beautiful and intuitive interfaces that delight users and drive engagement.',
      image: '/images/expertise-1.jpg',
    },
    {
      title: 'Web Development',
      description: 'Building fast, scalable, and modern web experiences with the latest technologies.',
      image: '/images/expertise-2.jpg',
    },
    {
      title: 'SEO Optimization',
      description: 'Driving visibility and traffic through data-driven optimization strategies.',
      image: '/images/expertise-3.jpg',
    },
    {
      title: 'Low-Code Solutions',
      description: 'Accelerating development with innovative low-code and no-code platforms.',
      image: '/images/expertise-4.jpg',
    },
  ];

  return (
    <section className="w-full bg-background">
      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="space-y-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Experience</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-4">
                <p className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <div className="text-6xl md:text-7xl font-bold text-foreground">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expertise Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">Company Expertise</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {expertise.map((item, idx) => (
            <div key={idx} className="group overflow-hidden rounded-lg">
              <div className="relative h-64 md:h-80 overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8 bg-background border border-t-0 border-border">
                <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
