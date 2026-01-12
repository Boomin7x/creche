import { CONTENT } from '@/constants/content';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Slogan */}
          <div>
            <img
              src="/Elements-landing-page/Logotypes/Logo Petit Manguiert_Mono_négatif/Logo Petit Manguier_mono_négatif_Plan de travail 1 copie 10.svg"
              alt="Petit Manguier"
              className="h-16 w-auto mb-4"
            />
            <p className="text-gray-400 italic">{CONTENT.footer.slogan}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{CONTENT.footer.contact.title}</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>{CONTENT.footer.contact.phone}</p>
              <p>{CONTENT.footer.contact.email}</p>
              <p className="mt-4">{CONTENT.footer.contact.address}</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{CONTENT.footer.hours.title}</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>{CONTENT.footer.hours.weekdays}</p>
              <p>{CONTENT.footer.hours.special}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Petit Manguier. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
