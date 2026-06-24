'use client';

import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1f2a44] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">YANAR HUKUK</h3>
            <p className="text-sm text-gray-300">
              Bolu&apos;da hukuki danışmanlık ve temsil hizmetleri sunan profesyonel hukuk bürosu.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-gray-300 transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/hizmetlerimiz" className="hover:text-gray-300 transition-colors">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="hover:text-gray-300 transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-gray-300 transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim Bilgileri</h3>
            <address className="not-italic text-sm text-gray-300 space-y-2">
              <p>Tabaklar Mahallesi, Cumhuriyet Caddesi No: 123</p>
              <p>Merkez / Bolu</p>
              <p>Tel: (374) 123 45 67</p>
              <p>E-posta: info@yanarhukuk.com</p>
            </address>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-sm text-center text-gray-300">
          &copy; {currentYear} Yanar Hukuk Bürosu. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer; 