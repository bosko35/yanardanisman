'use client';

import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  href: string;
}

const ServiceCard = ({ title, description, icon, href }: ServiceCardProps) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1 flex flex-col h-full">
      <div className="p-6 flex-grow">
        {icon && <div className="text-[#1f2a44] mb-4">{icon}</div>}
        <h3 className="text-xl font-semibold text-[#1f2a44] mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
      </div>
      <div className="px-6 pb-4">
        <Link 
          href={href} 
          className="text-[#1f2a44] font-medium hover:text-[#2c3c5d] inline-flex items-center"
        >
          Daha Fazla
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard; 