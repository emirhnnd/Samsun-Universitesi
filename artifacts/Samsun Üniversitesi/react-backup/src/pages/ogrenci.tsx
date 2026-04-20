import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, CalendarDays, Briefcase, FileSpreadsheet } from "lucide-react";

export default function Ogrenci() {
  const links = [
    {
      title: "Akademik Takvim",
      desc: "Üniversite genel akademik takvimi ve önemli tarihler",
      icon: <CalendarDays size={40} className="text-primary" />,
      url: "https://oidb.samsun.edu.tr/akademik-takvim/",
      color: "from-primary/20 to-transparent",
      borderColor: "border-primary/20"
    },
    {
      title: "Staj Bilgileri",
      desc: "Zorunlu ve gönüllü staj yönergeleri, başvuru formları",
      icon: <Briefcase size={40} className="text-secondary" />,
      url: "https://mf.samsun.edu.tr/staj/",
      color: "from-secondary/20 to-transparent",
      borderColor: "border-secondary/20"
    },
    {
      title: "Ders Programı",
      desc: "Yazılım Mühendisliği Güz Dönemi lisans ders programı",
      icon: <FileSpreadsheet size={40} className="text-accent" />,
      url: "https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-lisans-ders-programi/",
      color: "from-accent/20 to-transparent",
      borderColor: "border-accent/20"
    }
  ];

  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
             <path d="M0,50 Q50,100 100,50 T200,50 L200,100 L0,100 Z" fill="#6B21A8"/>
             <path d="M0,80 Q50,30 100,80 T200,80 L200,100 L0,100 Z" fill="#00B4D8"/>
           </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Öğrenci İşleri</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Öğrencilerimiz için gerekli formlar, takvimler ve faydalı bağlantılar.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {links.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="block group" data-testid={`link-student-${i}`}>
              <Card className={`h-full border-2 ${item.borderColor} hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden bg-gradient-to-br ${item.color}`}>
                <CardContent className="p-8 flex flex-col h-full relative">
                  <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground font-medium mb-8 flex-1">{item.desc}</p>
                  
                  <div className="flex items-center text-sm font-bold text-foreground mt-auto group-hover:underline underline-offset-4">
                    Bağlantıya Git <ExternalLink className="ml-2 w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}