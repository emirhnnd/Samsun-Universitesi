import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Code2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-foreground text-white py-24 lg:py-36">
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
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
              Samsun Üniversitesi
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Geleceği İnşa Eden <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-accent">
                Yazılım Mühendisleri
              </span>{" "}
              Yetiştiriyoruz
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed">
              Bilimsel, ahlaki ve evrensel değerlere sahip, yenilikçi ve araştırmacı bir eğitim anlayışıyla yazılım dünyasına yön verin.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-14 text-base rounded-full"
                asChild
                data-testid="button-hero-egitim"
              >
                <Link href="/egitim">
                  Eğitim Programı
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold px-8 h-14 text-base rounded-full"
                asChild
                data-testid="button-hero-about"
              >
                <Link href="/bolumumuz">Bölümümüz Hakkında</Link>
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
              <div className="text-4xl lg:text-5xl font-black">8</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">Akademik Personel</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">4 Yıl</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">Lisans Programı</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl lg:text-5xl font-black">%30</div>
              <div className="text-sm lg:text-base font-semibold text-primary-foreground/80 uppercase tracking-wide">İngilizce Eğitim</div>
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
            <Link href="/egitim">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <BookOpen size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">Eğitim</h3>
                    <p className="text-muted-foreground text-sm font-medium">Ders programları ve staj bilgileri</p>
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
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-secondary transition-colors">Personel</h3>
                    <p className="text-muted-foreground text-sm font-medium">Akademik ve idari kadromuz</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/bolumumuz">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <Code2 size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">Bölümümüz</h3>
                    <p className="text-muted-foreground text-sm font-medium">Tanıtım, vizyon ve yönetim</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Department Intro */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="text-sm font-bold text-primary uppercase tracking-widest">Yazılım Mühendisliği Bölümü</div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                Teknolojinin Geleceğini Birlikte Şekillendiriyoruz
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Modern yazılım geliştirme süreçlerine hakim, yapay zeka, veri bilimi ve siber güvenlik gibi güncel teknolojilerde yetkin mühendisler yetiştiriyoruz.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Güçlü akademik kadromuz, güncel müfredatımız ve sektör iş birliklerimizle öğrencilerimize ulusal ve uluslararası arenada rekabetçi bir kariyer için gerekli bilgi ve becerileri kazandırıyoruz.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-full"
                asChild
                data-testid="button-learn-more"
              >
                <Link href="/bolumumuz">
                  Daha Fazla Bilgi <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Code2 size={28} />, title: "Yazılım Geliştirme", desc: "Modern diller ve framework'ler ile pratiğe dayalı eğitim", color: "bg-primary/10 text-primary" },
                { icon: <BookOpen size={28} />, title: "Yapay Zeka", desc: "Makine öğrenmesi ve derin öğrenme alanında ileri eğitim", color: "bg-secondary/10 text-secondary" },
                { icon: <Users size={28} />, title: "Siber Güvenlik", desc: "Güvenli sistemler geliştirme ve güvenlik açıkları analizi", color: "bg-accent/10 text-accent" },
                { icon: <ArrowRight size={28} />, title: "Veri Bilimi", desc: "Büyük veri analizi ve görselleştirme teknikleri", color: "bg-primary/10 text-primary" },
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 space-y-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
