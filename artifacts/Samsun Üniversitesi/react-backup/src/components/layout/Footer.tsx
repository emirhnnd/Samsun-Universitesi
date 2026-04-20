import { Link } from "wouter";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiYoutube } from "react-icons/si";
import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}samsun-logo.png`}
                alt="Samsun Üniversitesi"
                className="h-14 w-14 object-contain brightness-0 invert"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">Samsun Üniversitesi</span>
                <span className="text-sm font-medium text-primary">Yazılım Mühendisliği Bölümü</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bilimsel, ahlaki ve evrensel değerlere sahip, yenilikçi yazılım mühendisleri yetiştirmeyi amaçlayan öncü bölüm.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary transition-colors" data-testid="link-social-facebook">
                <SiFacebook size={18} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary transition-colors" data-testid="link-social-twitter">
                <SiX size={18} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary transition-colors" data-testid="link-social-instagram">
                <SiInstagram size={18} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary transition-colors" data-testid="link-social-youtube">
                <SiYoutube size={18} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary transition-colors" data-testid="link-social-linkedin">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-3">Hızlı Bağlantılar</h3>
            <ul className="space-y-3">
              <li><Link href="/bolumumuz" className="text-gray-400 hover:text-primary transition-colors">Bölümümüz</Link></li>
              <li><Link href="/egitim" className="text-gray-400 hover:text-primary transition-colors">Eğitim</Link></li>
              <li><Link href="/personel" className="text-gray-400 hover:text-primary transition-colors">Personel</Link></li>
              <li><Link href="/iletisim" className="text-gray-400 hover:text-primary transition-colors">İletişim</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-3">Kurumsal</h3>
            <ul className="space-y-3">
              <li><a href="https://samsun.edu.tr" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Samsun Üniversitesi</a></li>
              <li><a href="https://mf.samsun.edu.tr" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Mühendislik Fakültesi</a></li>
              <li><a href="https://yazilimmuhendisligi.samsun.edu.tr/wp-content/uploads/sites/62/2025/12/Akademik-Takvim-2025-2026.pdf" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Akademik Takvim</a></li>
              <li><a href="https://yazilimmuhendisligi.samsun.edu.tr" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Bölüm Web Sitesi</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-3">İletişim</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                <span>Yazılım Mühendisliği Bölümü<br />Ballıca Kampüsü<br />55420 İlkadım / Samsun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={18} />
                <span>0 (362) 457 60 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={18} />
                <a href="mailto:yazilimmuh@samsun.edu.tr" className="hover:text-white transition-colors">yazilimmuh@samsun.edu.tr</a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="text-primary shrink-0" size={18} />
                <a href="https://yazilimmuhendisligi.samsun.edu.tr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">yazilimmuhendisligi.samsun.edu.tr</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Samsun Üniversitesi Yazılım Mühendisliği Bölümü. Tüm hakları saklıdır.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
