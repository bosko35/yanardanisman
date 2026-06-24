'use client';

import Image from 'next/image';

interface LawyerCardProps {
  name: string;
  title: string;
  bio: string;
  imageSrc: string;
  contactEmail?: string;
}

const LawyerCard = ({ name, title, bio, imageSrc, contactEmail }: LawyerCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative w-full h-64">
        <Image
          src={imageSrc}
          alt={`Av. ${name}`}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-[#1f2a44] mb-1">Av. {name}</h3>
        <p className="text-gray-600 font-medium mb-3">{title}</p>
        <p className="text-gray-700 mb-4">{bio}</p>
        {contactEmail && (
          <a 
            href={`mailto:${contactEmail}`}
            className="text-[#1f2a44] font-medium hover:text-[#2c3c5d] inline-flex items-center"
          >
            E-posta Gönder
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

export default LawyerCard; 