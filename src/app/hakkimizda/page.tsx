'use client';

import Image from 'next/image';
import LawyerCard from '../components/LawyerCard';

export default function AboutPage() {
  const lawyers = [
    {
      name: 'Mehmet Yanar',
      title: 'Kurucu Avukat, Ceza Hukuku Uzmanı',
      bio: 'Ankara Üniversitesi Hukuk Fakültesi mezunu olan Av. Mehmet Yanar, 15 yıllık deneyimiyle özellikle ceza hukuku alanında uzmanlık sahibidir. Birçok karmaşık davada başarılı savunmalar gerçekleştirmiştir.',
      imageSrc: '/logoyanar.png',
      contactEmail: 'mehmet.yanar@yanarhukuk.com'
    },
    {
      name: 'Ayşe Yanar',
      title: 'Ortak, Aile Hukuku Uzmanı',
      bio: 'İstanbul Üniversitesi Hukuk Fakültesi mezunu olan Av. Ayşe Yanar, aile hukuku alanında 10 yılı aşkın deneyime sahiptir. Boşanma, velayet ve nafaka davalarında uzmanlaşmıştır.',
      imageSrc: '/logoyanar.png',
      contactEmail: 'ayse.yanar@yanarhukuk.com'
    },
    {
      name: 'Ali Güven',
      title: 'Kıdemli Avukat, Ticaret Hukuku Uzmanı',
      bio: 'Galatasaray Üniversitesi Hukuk Fakültesi mezunu olan Av. Ali Güven, ticaret hukuku alanında uzmanlaşmıştır. Şirket birleşmeleri, devralmaları ve ticari uyuşmazlıklar konusunda geniş deneyime sahiptir.',
      imageSrc: '/logoyanar.png',
      contactEmail: 'ali.guven@yanarhukuk.com'
    }
  ];

  const values = [
    {
      title: 'Güven',
      description: 'Müvekkillerimizle aramızda güvene dayalı ilişkiler kurarız. Şeffaflık ve dürüstlük, çalışma prensibimizin temelini oluşturur.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'Profesyonellik',
      description: 'Her davaya profesyonel bir yaklaşımla hazırlanır, detaylı araştırma ve analiz yaparız. Müvekkillerimize en yüksek standartlarda hizmet sunarız.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Gizlilik',
      description: 'Müvekkillerimizin bilgilerinin gizliliğine büyük önem veririz. Avukat-müvekkil ilişkisi çerçevesinde tam bir gizlilik sağlarız.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: 'Sonuç Odaklılık',
      description: 'Müvekkillerimiz için en iyi sonucu elde etmeye odaklanırız. Karmaşık davalar için yaratıcı ve etkili stratejiler geliştiririz.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    }
  ];

  return (
    <div className="bg-[#f9f7f3] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hakkımızda Bölümü */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#1f2a44] mb-4">
              Hakkımızda
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Bolu&apos;da hukuki danışmanlık ve temsil hizmetleri sunan deneyimli avukatlarımızla
              hukuki sorunlarınızda yanınızdayız.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#1f2a44] mb-4">Yanar Hukuk Bürosu</h2>
                <p className="text-gray-700 mb-4">
                  2010 yılında Bolu&apos;da kurulan Yanar Hukuk Bürosu, kuruluşundan bu yana hukuki sorunlara 
                  profesyonel çözümler sunmaktadır. Kurucumuz Av. Mehmet Yanar liderliğinde, 
                  deneyimli avukatlarımızla Bolu ve çevresinde birçok kişi ve kuruma hizmet vermenin 
                  gururunu yaşıyoruz.
                </p>
                <p className="text-gray-700 mb-4">
                  Büromuz, ceza hukuku, aile hukuku, ticaret hukuku, icra hukuku, iş hukuku ve idare hukuku 
                  alanlarında uzmanlaşmış avukatlarımızla kapsamlı hukuki hizmetler sunmaktadır.
                </p>
                <p className="text-gray-700">
                  Müvekkillerimizin haklarını en iyi şekilde savunmak ve hukuki sorunlarına adil çözümler üretmek 
                  temel misyonumuzdur. Her davaya özel yaklaşımlar geliştirerek, müvekkillerimizin 
                  menfaatlerini korumak için çalışıyoruz.
                </p>
              </div>
              <div className="relative min-h-[300px]">
                <Image
                  src="/office.jpg"
                  alt="Yanar Hukuk Bürosu"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Avukatlarımız Bölümü */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1f2a44] mb-4">
              Avukatlarımız
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Deneyimli ve uzman avukatlarımızla hukuki ihtiyaçlarınızda yanınızdayız.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lawyers.map((lawyer, index) => (
              <LawyerCard
                key={index}
                name={lawyer.name}
                title={lawyer.title}
                bio={lawyer.bio}
                imageSrc={lawyer.imageSrc}
                contactEmail={lawyer.contactEmail}
              />
            ))}
          </div>
        </div>

        {/* Değerlerimiz Bölümü */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1f2a44] mb-4">
              Değerlerimiz
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Yanar Hukuk Bürosu olarak çalışmalarımızda bizi yönlendiren temel değerlerimiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md flex">
                <div className="text-[#1f2a44] mr-4 flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1f2a44] mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 