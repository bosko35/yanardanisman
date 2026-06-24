import Link from 'next/link';
import Image from 'next/image';
import Button from './components/Button';
import ServiceCard from './components/ServiceCard';

export default function Home() {
  const services = [
    {
      title: 'Ceza Hukuku',
      description: 'Ceza davalarında savunma ve hukuki danışmanlık hizmetleri sunuyoruz.',
      href: '/hizmetlerimiz#ceza-hukuku'
    },
    {
      title: 'Aile Hukuku',
      description: 'Boşanma, velayet, nafaka ve miras davaları konusunda uzman danışmanlık.',
      href: '/hizmetlerimiz#aile-hukuku'
    },
    {
      title: 'Ticaret Hukuku',
      description: 'Şirketler, sözleşmeler ve ticari uyuşmazlıklar için hukuki çözümler.',
      href: '/hizmetlerimiz#ticaret-hukuku'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#1f2a44] text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/courthouse.jpg"
            alt="Adliye Binası"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Yanar Hukuk Bürosu - Güvenilir Hukuki Danışmanınız
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mb-8">
            Bolu'da hukuki ihtiyaçlarınız için profesyonel ve güvenilir çözümler sunuyoruz. 
            Deneyimli avukatlarımızla haklarınızı en iyi şekilde savunuyoruz.
          </p>
          <Button href="/iletisim" className="text-lg py-3 px-8">
            Randevu Talep Et
          </Button>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1f2a44] mb-4">Hizmetlerimiz</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Yanar Hukuk Bürosu olarak, aşağıdaki alanlarda uzmanlaşmış avukatlarımızla 
              hukuki sorunlarınıza çözüm sunuyoruz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title} 
                description={service.description}
                href={service.href}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button href="/hizmetlerimiz" variant="outline">
              Tüm Hizmetlerimiz
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-[#f0f0f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1f2a44] mb-4">Neden Biz?</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Yanar Hukuk Bürosu olarak, müvekkillerimizin hukuki süreçlerini 
              profesyonelce yönetiyoruz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-[#1f2a44] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-8 w-8 text-white" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1f2a44] mb-2">Güven</h3>
              <p className="text-gray-600">
                Müvekkillerimizle güvene dayalı ilişkiler kurarak, hukuki süreçleri şeffaf bir şekilde yürütüyoruz.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-[#1f2a44] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-8 w-8 text-white" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1f2a44] mb-2">Etkinlik</h3>
              <p className="text-gray-600">
                Hızlı ve etkin çözümler üretme konusunda uzmanız. Zaman kaybetmeden haklarınızı savunuyoruz.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-[#1f2a44] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-8 w-8 text-white" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1f2a44] mb-2">Uzmanlık</h3>
              <p className="text-gray-600">
                Her hukuk alanında uzmanlaşmış avukatlarımızla, karmaşık davalarınızda yanınızdayız.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-[#1f2a44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Hukuki Danışmanlık Alın</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Hukuki sorunlarınızı çözmek için ilk adımı atın. Deneyimli avukatlarımız size yardımcı olmak için hazır.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/iletisim" variant="secondary">
              Bize Ulaşın
            </Button>
            <Button href="/hakkimizda">
              Ekibimizi Tanıyın
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
