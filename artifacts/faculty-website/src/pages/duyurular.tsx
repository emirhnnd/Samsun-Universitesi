import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Bell, ArrowRight } from "lucide-react";

export default function Duyurular() {
  const announcements = [
    { id: 1, title: "2025-2026 Eğitim-Öğretim Yılı Güz Dönemi Ders Kayıtları Hakkında Önemli Duyuru", date: "15 Eylül 2025", cat: "Öğrenci" },
    { id: 2, title: "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Başvuru Süreci", date: "12 Eylül 2025", cat: "Araştırma" },
    { id: 3, title: "Yazılım Mühendisliği Bölümü Seminer Serisi - 1: Yapay Zeka ve Gelecek", date: "10 Eylül 2025", cat: "Etkinlik" },
    { id: 4, title: "Mühendislik Fakültesi Güz Dönemi Ortak Sınav Programı", date: "05 Eylül 2025", cat: "Sınav" },
    { id: 5, title: "Yemekhane Başvuruları Başladı", date: "01 Eylül 2025", cat: "Genel" },
    { id: 6, title: "Erasmus+ Öğrenim ve Staj Hareketliliği İlanı", date: "28 Ağustos 2025", cat: "Uluslararası" },
    { id: 7, title: "Teknofest 2025 Takım Başvuruları Alınmaya Başlandı", date: "20 Ağustos 2025", cat: "Yarışma" },
    { id: 8, title: "Öğrenci Temsilcisi Seçimleri Hakkında Bilgilendirme", date: "15 Ağustos 2025", cat: "Öğrenci" },
  ];

  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <circle cx="80" cy="50" r="40" stroke="#00B4D8" strokeWidth="4" fill="none"/>
             <circle cx="70" cy="60" r="30" stroke="#F97316" strokeWidth="4" fill="none"/>
             <circle cx="90" cy="40" r="50" stroke="#6B21A8" strokeWidth="4" fill="none"/>
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl flex items-center gap-6">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary backdrop-blur-sm border border-primary/30 shrink-0 hidden sm:flex">
              <Bell size={32} />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-extrabold mb-4 tracking-tight">Duyurular</h1>
              <p className="text-lg lg:text-xl text-gray-300 font-medium">Fakültemiz ile ilgili en güncel duyuru ve ilanlar.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {announcements.map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 hover:shadow-md transition-all duration-300 h-full flex flex-col bg-card relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <CardContent className="p-6 flex-1 flex flex-col ml-1">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="font-semibold text-xs py-1 px-2.5">
                    {item.cat}
                  </Badge>
                  <div className="flex items-center text-xs font-semibold text-muted-foreground">
                    <CalendarIcon size={12} className="mr-1" />
                    {item.date}
                  </div>
                </div>
                <h3 className="text-lg font-bold leading-snug mb-6 group-hover:text-primary transition-colors flex-1">
                  {item.title}
                </h3>
                <a href="#" className="inline-flex items-center text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors mt-auto w-fit" data-testid={`link-announcement-${item.id}`}>
                  İncele <ArrowRight className="ml-1.5 h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}