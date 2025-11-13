"use client"
import React from 'react';

type TeamMember = {
  name: string;
  role: string;
  bio?: string;
};

const TeamSection: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      name: 'Pst Agnes Ali',
      role: 'Convener',
      bio: 'Pst Agnes leads our community outreach with decades of experience in pastoral care and organizing events that uplift families.',
    },
    {
      name: 'Pst Paul Ali',
      role: 'Co-Convener',
      bio: 'Paul coordinates volunteer programs and partners to ensure our initiatives reach those in need quickly and reliably.',
    },
    {
      name: 'Emuaye Grace',
      role: 'Treasurer / Legal Advisor',
      bio: 'Grace handles financial oversight and legal guidance, keeping the organisation compliant and mission-focused.',
    },
    {
      name: 'Ali Gideon',
      role: 'Logistics Manager',
      bio: 'Gideon plans and executes our logistics — from supplies to transportation — so events run smoothly.',
    },
    {
      name: 'Ali Grace',
      role: 'Medical Lead',
      bio: 'Grace leads medical outreach, coordinating clinics and health education in underserved communities.',
    },
  ];

  // (Removed profile action arrow per user request)

  // Map specific members to images placed in public/assets
  const imagesByName: Record<string, string> = {
    'Pst Agnes Ali': '/assets/agnes.jpg',
    'Pst Paul Ali': '/assets/paul.jpg',
    'Emuaye Grace': '/assets/ag.jpg',
    'Ali Gideon': '/assets/gideon.jpg',
    'Ali Grace': '/assets/grace.jpg',
  };

  // fallback small set in case a member isn't mapped
  const fallbackImages = ['/assets/image1.jpg', '/assets/image2.jpeg', '/assets/image3.jpg'];

  const [erroredMap, setErroredMap] = React.useState<Record<number, boolean>>({});

  const ProfilePlaceholder = ({ name }: { name: string }) => (
    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xl font-medium">
      {name.split(' ').map(n => n[0]).slice(0,2).join('')}
    </div>
  );

  return (
    <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="team-heading">
      <h2 id="team-heading" className="text-4xl font-semibold text-center mb-12">Meet Our Team</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => {
          return (
            <article
              key={member.name}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* image if exists in public/assets, otherwise placeholder initials */}
                {(() => {
                  const imgSrc = imagesByName[member.name] ?? fallbackImages[index % fallbackImages.length];
                  const hasErrored = !!erroredMap[index];

                  if (imgSrc && !hasErrored) {
                    return (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imgSrc}
                        alt={`Portrait of ${member.name}`}
                        className="w-20 h-20 rounded-full object-cover flex-shrink-0 ring-2 ring-indigo-50"
                        onError={() => setErroredMap(prev => ({ ...prev, [index]: true }))}
                      />
                    );
                  }

                  return <ProfilePlaceholder name={member.name} />;
                })()}

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-green-600 font-medium mt-1">{member.role}</p>
                  {member.bio && (
                    <p className="mt-3 text-sm text-gray-600">{member.bio}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end">
                <div className="text-xs text-gray-400">{index + 1}/{teamMembers.length}</div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default TeamSection;