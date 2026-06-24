'use client';

import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';

export default function ServicesPage() {
  const services = [
    {
      id: 'ceza-hukuku',
      title: 'Ceza Hukuku',
      description: 'Ceza hukuku kapsamında savunma ve müdafilik hizmetleri. Uzman avukatlarımız, soruşturma aşamasından başlayarak tüm ceza davası süreçlerinde hukuki destek sağlamaktadır.',
      details: [
        'Soruşturma ve kovuşturma aşamalarında savunma',
        'Tutukluluk durumlarında hukuki destek',
        'İfade ve sorgu süreçlerinde avukat desteği',
        'Ceza davalarında savunma stratejileri oluşturma',
        'İtiraz ve temyiz süreçlerinde hukuki danışmanlık'
      ]
    },
    {
      id: 'aile-hukuku',
      title: 'Aile Hukuku',
      description: 'Aile hukuku alanında boşanma, nafaka, velayet ve mal paylaşımı gibi konularda uzman danışmanlık hizmetleri sunuyoruz.',
      details: [
        'Anlaşmalı ve çekişmeli boşanma davaları',
        'Nafaka (iştirak ve yoksulluk) talepleri',
        'Velayet ve kişisel ilişki tesisi davaları',
        'Mal rejimi tasfiyesi ve mal paylaşımı',
        'Nişan bozulması ve maddi-manevi tazminat talepleri'
      ]
    },
    {
      id: 'ticaret-hukuku',
      title: 'Ticaret Hukuku',
      description: 'Ticari sözleşmeler, şirket kurulumları, satın alma ve birleşmeler, fikri mülkiyet hakları ve rekabet hukuku konularında danışmanlık.',
      details: [
        'Şirket kuruluşu, birleşme ve devralma işlemleri',
        'Ticari sözleşmelerin hazırlanması ve incelenmesi',
        'Ticari uyuşmazlıkların çözümü',
        'Şirket tasfiye süreçlerinde danışmanlık',
        'Rekabet hukuku uyuşmazlıkları'
      ]
    },
    {
      id: 'icra-hukuku',
      title: 'İcra Hukuku',
      description: 'Alacak ve borç ilişkilerinde icra takibi başlatma, haciz işlemleri ve itiraz davalarında hukuki danışmanlık ve temsil.',
      details: [
        'İcra takibi başlatma ve sürdürme',
        'İcra takiplerine itiraz ve menfi tespit davaları',
        'Haciz işlemleri ve kaldırılması',
        'İflas davaları ve iflas erteleme talepleri',
        'Konkordato süreçlerinde danışmanlık'
      ]
    },
    {
      id: 'is-hukuku',
      title: 'İş Hukuku',
      description: 'İşçi-işveren ilişkilerinde hakların korunması, iş sözleşmeleri, tazminatlar ve işe iade davaları konularında hukuki destek.',
      details: [
        'İş sözleşmesi hazırlama ve inceleme',
        'İşçilik alacakları (kıdem, ihbar, fazla mesai vb.)',
        'İşe iade davaları',
        'Mobbinge karşı hukuki koruma',
        'Toplu iş hukuku uyuşmazlıkları'
      ]
    },
    {
      id: 'idare-hukuku',
      title: 'İdare Hukuku',
      description: 'İdari işlem ve kararların iptali, tam yargı davaları ve diğer idari uyuşmazlıklarda hukuki destek ve temsil.',
      details: [
        'İdari işlemlerin iptali davaları',
        'Tam yargı davaları',
        'Kamu ihale uyuşmazlıkları',
        'Kamulaştırma davaları',
        'Vergi uyuşmazlıkları'
      ]
    }
  ];

  return (
    <div className="bg-[#f9f7f3] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1f2a44] mb-4">
            Hizmetlerimiz
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Yanar Hukuk Bürosu olarak, aşağıdaki alanlarda uzmanlaşmış avukatlarımızla 
            hukuki sorunlarınızda yanınızdayız.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service) => (
            <div id={service.id} key={service.id} className="scroll-mt-20">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-[#1f2a44] mb-4">{service.title}</h2>
                  <p className="text-gray-700 mb-6">{service.description}</p>
                  
                  <h3 className="text-lg font-semibold text-[#1f2a44] mb-3">Sunduğumuz Hizmetler:</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
                    {service.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                  
                  <Button href="/iletisim" variant="primary">
                    Danışmanlık Talep Et
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-[#1f2a44] mb-4">
            Farklı Bir Hukuki Sorununuz mu Var?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Listelenmeyen bir hukuki konu hakkında danışmanlık almak için bizimle iletişime geçebilirsiniz.
            Avukatlarımız size en kısa sürede yardımcı olacaktır.
          </p>
          <Button href="/iletisim" variant="outline">
            Bize Ulaşın
          </Button>
        </div>
      </div>
    </div>
  );
} 