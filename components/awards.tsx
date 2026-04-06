import Image from 'next/image';

export function Awards() {
  const awards = [
    {
      id: 1,
      name: 'Best Design Award',
      year: '2024',
      image: '/images/award-1.jpg',
    },
    {
      id: 2,
      name: 'Innovation Excellence',
      year: '2023',
      image: '/images/award-2.jpg',
    },
    {
      id: 3,
      name: 'Outstanding Achievement',
      year: '2023',
      image: '/images/award-3.jpg',
    },
    {
      id: 4,
      name: 'Best Agency Award',
      year: '2022',
      image: '/images/award-4.jpg',
    },
    {
      id: 5,
      name: 'Client Choice Award',
      year: '2022',
      image: '/images/award-5.jpg',
    },
  ];

  return (
    <section className="w-full bg-muted py-16 md:py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Awards & Recognition
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Honored by industry leaders for our exceptional work and innovative approach
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {awards.map((award) => (
            <div
              key={award.id}
              className="group flex flex-col items-center"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4 overflow-hidden rounded-full">
                <Image
                  src={award.image}
                  alt={award.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-center font-semibold text-foreground mb-1">{award.name}</h3>
              <p className="text-sm text-muted-foreground">{award.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
