import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Newspaper } from "lucide-react";

export default function Haberler() {
  const news = [
    { 
      id: 1, 
      title: "TEKNOFEST 2025'te Büyük Başarı", 
      excerpt: "Mühendislik Fakültesi öğrencilerimizin geliştirdiği otonom araç projesi, TEKNOFEST Savaşan İHA kategorisinde finale kalmaya hak kazandı.", 
      date: "18 Eyl 2025", 
      cat: "Başarı",
      color: "from-blue-500 to-primary",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path d="M0,100 C20,0 50,0 100,100 Z" fill="currentColor"/></svg>
    },
    { 
      id: 2, 
      title: "Yeni Yapay Zeka Laboratuvarı Açıldı", 
      excerpt: "Fakültemiz bünyesinde kurulan ve en güncel donanımlara sahip yeni nesil yapay zeka araştırma laboratuvarı öğrencilerin ve akademisyenlerin kullanımına açıldı.", 
      date: "12 Eyl 2025", 
      cat: "Altyapı",
      color: "from-purple-500 to-secondary",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="10"/><circle cx="50" cy="50" r="20" fill="currentColor"/></svg>
    },
    { 
      id: 3, 
      title: "Uluslararası Yazılım Konferansı'na Ev Sahipliği Yaptık", 
      excerpt: "15 farklı ülkeden 200'ü aşkın akademisyenin katılımıyla gerçekleştirilen 3. Uluslararası Yazılım Mühendisliği Konferansı fakültemizde başarıyla tamamlandı.", 
      date: "05 Eyl 2025", 
      cat: "Etkinlik",
      color: "from-orange-500 to-accent",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect x="20" y="20" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="8" transform="rotate(45 50 50)"/></svg>
    },
    { 
      id: 4, 
      title: "TÜBİTAK Proje Desteklerinde Zirvedeyiz", 
      excerpt: "Bu yıl fakültemiz akademisyenleri tarafından sunulan projelerin %80'i desteklenmeye hak kazanarak büyük bir başarıya imza atıldı.", 
      date: "28 Ağu 2025", 
      cat: "Araştırma",
      color: "from-teal-500 to-emerald-600",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path d="M10,90 L50,10 L90,90 Z" fill="currentColor"/></svg>
    },
    { 
      id: 5, 
      title: "Sanayi-Üniversite İşbirliği Protokolü İmzalandı", 
      excerpt: "Bölgemizin önde gelen teknoloji firmaları ile fakültemiz arasında staj ve ortak Ar-Ge projeleri geliştirilmesine yönelik işbirliği protokolü imzalandı.", 
      date: "20 Ağu 2025", 
      cat: "İşbirliği",
      color: "from-rose-500 to-red-600",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="10"/></svg>
    },
    { 
      id: 6, 
      title: "Mezuniyet Coşkusu", 
      excerpt: "2024-2025 Eğitim Öğretim Yılı Mezuniyet Töreni büyük bir coşkuyla kutlandı. Yeni mühendislerimiz diplomalarını alarak meslek hayatlarına ilk adımı attılar.", 
      date: "15 Tem 2025", 
      cat: "Öğrenci",
      color: "from-indigo-500 to-cyan-600",
      svg: <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><polygon points="20,20 80,20 80,80 20,80" fill="currentColor"/></svg>
    },
  ];

  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0,0 L100,100 L0,100 Z" fill="#F97316"/>
             <path d="M100,0 L100,100 L0,0 Z" fill="#6B21A8" opacity="0.7"/>
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl flex items-center gap-6">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent backdrop-blur-sm border border-accent/30 shrink-0 hidden sm:flex">
              <Newspaper size={32} />
            </div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-extrabold mb-4 tracking-tight">Haberler</h1>
              <p className="text-lg lg:text-xl text-gray-300 font-medium">Fakültemizden güncel haberler, başarılar ve etkinlikler.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 h-full flex flex-col border-none bg-card overflow-hidden rounded-3xl cursor-pointer">
              <div className={`h-48 relative overflow-hidden bg-gradient-to-br ${item.color} text-white flex items-center justify-center`}>
                {item.svg}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                <Badge className="absolute top-4 left-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border-none shadow-none font-bold px-3 py-1">
                  {item.cat}
                </Badge>
              </div>
              <CardContent className="p-8 flex-1 flex flex-col border border-t-0 border-border rounded-b-3xl group-hover:border-border/50">
                <div className="flex items-center text-xs font-bold text-muted-foreground mb-4">
                  <CalendarIcon size={14} className="mr-1.5" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold leading-snug mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground font-medium text-sm leading-relaxed mb-6 line-clamp-3">
                  {item.excerpt}
                </p>
                <div className="mt-auto text-sm font-bold text-primary group-hover:text-secondary transition-colors underline-offset-4 group-hover:underline">
                  Haberin Devamı
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}