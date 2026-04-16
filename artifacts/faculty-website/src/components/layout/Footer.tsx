import { Link } from "wouter";
import { GraduationCap, MapPin, Phone, Mail, Printer } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiYoutube } from "react-icons/si";
import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                <GraduationCap size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-tight">Samsun Üniversitesi</span>
                <span className="text-sm font-medium text-primary">Mühendislik Fakültesi</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bilimsel, ahlaki ve evrensel değerlere sahip, yenilikçi ve araştırmacı mühendisler yetiştirmeyi amaçlayan öncü eğitim kurumu.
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
              <li><Link href="/fakultemiz" className="text-gray-400 hover:text-primary transition-colors">Fakültemiz Hakkında</Link></li>
              <li><Link href="/bolumler" className="text-gray-400 hover:text-primary transition-colors">Bölümlerimiz</Link></li>
              <li><Link href="/personel" className="text-gray-400 hover:text-primary transition-colors">Akademik Kadro</Link></li>
              <li><Link href="/ogrenci" className="text-gray-400 hover:text-primary transition-colors">Öğrenci İşleri</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-3">Kurumsal</h3>
            <ul className="space-y-3">
              <li><a href="https://samsun.edu.tr" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Samsun Üniversitesi</a></li>
              <li><a href="https://oidb.samsun.edu.tr/akademik-takvim/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Akademik Takvim</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Kalite Yönetimi</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">KVKK Aydınlatma Metni</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-3">İletişim</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                <span>Samsun Üniversitesi Ballıca Kampüsü<br/>55420 İlkadım / Samsun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={18} />
                <span>0 (362) 457 60 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Printer className="text-primary shrink-0" size={18} />
                <span>0 (362) 457 60 10</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={18} />
                <a href="mailto:mf@samsun.edu.tr" className="hover:text-white transition-colors">mf@samsun.edu.tr</a>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Samsun Üniversitesi Mühendislik Fakültesi. Tüm hakları saklıdır.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
}