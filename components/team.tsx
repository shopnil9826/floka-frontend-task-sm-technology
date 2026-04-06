import Image from 'next/image';

export function Team() {
  const teamMembers = [
    {
      id: 1,
      name: 'Alex Turner',
      role: 'Creative Director',
      bio: 'Visionary leader with 10+ years in digital design',
      image: '/images/team-1.jpg',
    },
    {
      id: 2,
      name: 'Jordan Martinez',
      role: 'Lead Designer',
      bio: 'Passionate about creating intuitive user experiences',
      image: '/images/team-2.jpg',
    },
    {
      id: 3,
      name: 'Casey Lee',
      role: 'Senior Developer',
      bio: 'Tech enthusiast building scalable web solutions',
      image: '/images/team-3.jpg',
    },
    {
      id: 4,
      name: 'Morgan Davis',
      role: 'Strategy Lead',
      bio: 'Data-driven strategist focused on results',
      image: '/images/team-4.jpg',
    },
    {
      id: 5,
      name: 'Riley Johnson',
      role: 'UX Researcher',
      bio: 'Understanding users to drive better design',
      image: '/images/team-5.jpg',
    },
    {
      id: 6,
      name: 'Sam Wilson',
      role: 'Project Manager',
      bio: 'Ensuring smooth delivery and client satisfaction',
      image: '/images/team-6.jpg',
    },
  ];

  return (
    <section id="team" className="w-full bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">Meet Our Team</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mb-16 leading-relaxed">
          A passionate group of designers, developers, and strategists dedicated to creating exceptional digital experiences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group space-y-4"
            >
              <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground font-medium">{member.role}</p>
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
