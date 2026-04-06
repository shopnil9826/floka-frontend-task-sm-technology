export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: 'Floka transformed our digital presence. Their attention to detail and innovative approach exceeded our expectations.',
      author: 'Sarah Johnson',
      role: 'CEO, Tech Innovations Inc.',
      rating: 5,
    },
    {
      id: 2,
      quote: 'Working with the Floka team was an absolute pleasure. They understood our vision and brought it to life beautifully.',
      author: 'Michael Chen',
      role: 'Founder, Creative Studios',
      rating: 5,
    },
    {
      id: 3,
      quote: 'Professional, creative, and results-driven. Floka delivered exactly what we needed and more. Highly recommended!',
      author: 'Emma Williams',
      role: 'Marketing Director, Growth Labs',
      rating: 5,
    },
    {
      id: 4,
      quote: 'The quality of their work is exceptional. They truly care about their clients and it shows in every project.',
      author: 'David Rodriguez',
      role: 'CTO, Digital Solutions Co.',
      rating: 5,
    },
  ];

  const funFacts = [
    { number: '1000+', label: 'Projects Completed' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '500+', label: 'Happy Clients' },
    { number: '15+', label: 'Years Experience' },
  ];

  return (
    <section className="w-full bg-background">
      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">What Clients Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="border border-border rounded-lg p-8 space-y-4 hover:border-foreground/40 transition-colors"
            >
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lg">⭐</span>
                ))}
              </div>
              <blockquote className="text-foreground/80 italic leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              <div className="pt-4 border-t border-border">
                <p className="font-bold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fun Facts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">By The Numbers</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {funFacts.map((fact, idx) => (
            <div key={idx} className="text-center space-y-2">
              <div className="text-5xl md:text-6xl font-bold text-foreground">{fact.number}</div>
              <p className="text-muted-foreground text-sm">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
