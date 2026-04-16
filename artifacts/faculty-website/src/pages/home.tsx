import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Calendar, Newspaper, ArrowUpRight, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-foreground text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00B4D8" />
                <stop offset="50%" stopColor="#6B21A8" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
            </defs>
            <polygon points="0,0 100,0 100,100" fill="url(#grad1)" />
            <polygon points="0,100 100,0 0,0" fill="#00B4D8" opacity="0.3"/>
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <Badge variant="secondary" className="bg-primary/20 text-primary-foreground hover:bg-primary/30 border-primary/30 mb-4 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider rounded-full">
              Samsun Üniversitesi
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Geleceği İnşa Eden <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-accent">Mühendisler</span> Yetiştiriyoruz
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed">
              Bilimsel, ahlaki ve evrensel değerlere sahip, yenilikçi ve araştırmacı bir eğitim anlayışıyla mühendislik dünyasına yön verin.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-14 text-base rounded-full" asChild data-testid="button-hero-explore">
                <Link href="/bolumler">
                  Bölümlerimizi Keşfedin
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold px-8 h-14 text-base rounded-full" asChild data-testid="button-hero-about">
                <Link href="/fakultemiz">
                  Fakültemiz Hakkında
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-10 text-white border-b-4 border-accent">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">2007</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">Kuruluş Yılı</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">1</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">Aktif Bölüm</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">8</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">Akademik Personel</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">100%</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">İstihdam Oranı</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/bolumler">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <BookOpen size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">Bölümlerimiz</h3>
                    <p className="text-muted-foreground text-sm font-medium">Eğitim programlarını inceleyin</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/personel">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                    <Users size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-secondary transition-colors">Akademik Kadro</h3>
                    <p className="text-muted-foreground text-sm font-medium">Uzman eğitim kadromuz</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/ogrenci">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">Öğrenci İşleri</h3>
                    <p className="text-muted-foreground text-sm font-medium">Bilgi ve belgelere ulaşın</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-secondary font-bold tracking-wide uppercase mb-3 text-sm">
                <Calendar size={18} />
                Duyurular
              </div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-foreground tracking-tight">Güncel Duyurular</h2>
            </div>
            <Button variant="outline" asChild className="rounded-full border-2 hover:bg-secondary hover:text-white hover:border-secondary font-semibold" data-testid="button-all-announcements">
              <Link href="/duyurular">Tüm Duyurular <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 1, title: "2025-2026 Güz Dönemi Ders Kayıtları Hakkında", date: "15 Eyl 2025", cat: "Öğrenci" },
              { id: 2, title: "TÜBİTAK 2209-A Projeleri Başvuru Süreci", date: "12 Eyl 2025", cat: "Araştırma" },
              { id: 3, title: "Yazılım Mühendisliği Bölümü Seminer Serisi - 1", date: "10 Eyl 2025", cat: "Etkinlik" }
            ].map((item) => (
              <Card key={item.id} className="group border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden flex flex-col h-full bg-card">
                <div className="h-2 w-full bg-gradient-to-r from-primary to-secondary"></div>
                <CardContent className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <Badge variant="secondary" className="bg-muted text-muted-foreground font-semibold px-3 py-1">
                      {item.cat}
                    </Badge>
                    <span className="text-sm font-semibold text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug mb-6 group-hover:text-primary transition-colors flex-1">
                    {item.title}
                  </h3>
                  <Link href="/duyurular" className="inline-flex items-center text-primary font-bold text-sm hover:text-secondary transition-colors mt-auto">
                    Devamını Oku <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 lg:py-28 bg-foreground text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#F97316" d="M42.7,-73.4C56.6,-66.4,70.1,-56.3,80.1,-43.3C90.1,-30.3,96.6,-15.1,95.4,0C94.2,15.1,85.3,30.3,74.9,42.8C64.6,55.3,52.8,65.3,39.4,71.4C26,77.5,13,79.8,0.1,79.6C-12.8,79.4,-25.6,76.8,-37.8,70.5C-50,64.2,-61.6,54.1,-69.5,41.6C-77.4,29.1,-81.6,14.6,-82.1,-0.3C-82.6,-15.2,-79.4,-30.4,-70.8,-42.1C-62.2,-53.8,-48.2,-61.9,-34.5,-69C-20.8,-76.1,-10.4,-82.2,2.3,-86.2C15,-90.2,30,-88.2,42.7,-73.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-accent font-bold tracking-wide uppercase mb-3 text-sm">
                <Newspaper size={18} />
                Haberler
              </div>
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight">Fakülteden Haberler</h2>
            </div>
            <Button variant="outline" asChild className="rounded-full border-white/20 text-white bg-transparent hover:bg-white hover:text-foreground font-semibold" data-testid="button-all-news">
              <Link href="/haberler">Tüm Haberler <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 lg:-mx-8 lg:px-8 gap-6 snap-x hide-scrollbar">
            {[
              { id: 1, title: "TEKNOFEST 2025'te Büyük Başarı", excerpt: "Öğrencilerimizin geliştirdiği otonom araç projesi, TEKNOFEST yarışmalarında finale kalmaya hak kazandı.", color: "from-primary/80 to-primary" },
              { id: 2, title: "Yeni Yapay Zeka Laboratuvarı Açıldı", excerpt: "Fakültemiz bünyesinde kurulan yeni nesil yapay zeka araştırma laboratuvarı öğrencilerin kullanımına açıldı.", color: "from-secondary/80 to-secondary" },
              { id: 3, title: "Uluslararası Yazılım Konferansı'na Ev Sahipliği Yaptık", excerpt: "15 farklı ülkeden akademisyenlerin katılımıyla gerçekleştirilen konferans başarıyla tamamlandı.", color: "from-accent/80 to-accent" },
              { id: 4, title: "TÜBİTAK Proje Desteklerinde Zirvedeyiz", excerpt: "Bu yıl fakültemiz akademisyenleri tarafından sunulan projelerin %80'i desteklenmeye hak kazandı.", color: "from-primary/80 to-secondary/80" }
            ].map((item) => (
              <Link key={item.id} href="/haberler" className="min-w-[320px] max-w-[400px] w-full snap-start group block">
                <div className={`h-48 rounded-t-3xl bg-gradient-to-br ${item.color} p-6 relative overflow-hidden flex items-end justify-between`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute -right-4 -bottom-4 opacity-30 group-hover:scale-110 transition-transform duration-500">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 16 4-4-4-4"/><path d="M8 12h8"/></svg>
                  </div>
                  <div className="relative z-10 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                    Haber
                  </div>
                  <div className="relative z-10 w-10 h-10 rounded-full bg-white text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
                <div className="bg-card text-card-foreground border border-border border-t-0 rounded-b-3xl p-6 h-48 flex flex-col justify-between group-hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-xl line-clamp-2 leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mt-2">{item.excerpt}</p>
                  <span className="text-xs font-bold text-muted-foreground mt-4 block">1 Eyl 2025</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}