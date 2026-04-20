import PageLayout from "@/components/layout/PageLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Target, Users, BookOpen, Clock, MapPin, Award, Network, Database, Code } from "lucide-react";

export default function Bolumumuz() {
  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,100 L100,0 L100,100 Z" fill="#00B4D8" />
            <path d="M0,50 L50,0 L0,0 Z" fill="#6B21A8" />
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Bölümümüz</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Yazılım Mühendisliği Bölümü hakkında tanıtım, misyon ve vizyon bilgilerimiz ile yönetim kadromuz.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <Tabs defaultValue="tanitim" className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-12 h-auto p-2 bg-muted/50 rounded-2xl">
            <TabsTrigger value="tanitim" className="text-base py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold" data-testid="tab-tanitim">Tanıtım</TabsTrigger>
            <TabsTrigger value="misyon" className="text-base py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold" data-testid="tab-misyon">Vizyon & Misyon</TabsTrigger>
            <TabsTrigger value="yonetim" className="text-base py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold" data-testid="tab-yonetim">Yönetim</TabsTrigger>
            <TabsTrigger value="anabilim" className="text-base py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold" data-testid="tab-anabilim">Anabilim Dalları</TabsTrigger>
          </TabsList>

          {/* Tanıtım Tab */}
          <TabsContent value="tanitim" className="space-y-8 animate-in fade-in-50 duration-500">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground">Yazılım Mühendisliği Bölümü</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Yazılım Mühendisliği Bölümü, Samsun Üniversitesi Mühendislik Fakültesi bünyesinde modern yazılım geliştirme, yapay zeka, veri bilimi ve siber güvenlik alanlarında nitelikli mühendisler yetiştirmeyi amaçlamaktadır.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Bölümümüz; güçlü akademik kadrosu, güncel müfredatı ve sektör iş birlikleriyle öğrencilerine ulusal ve uluslararası arenada rekabetçi bir kariyer için gerekli bilgi ve becerileri kazandırmaktadır.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Eğitim sürecinde teorik bilginin yanı sıra proje tabanlı çalışmalar, staj uygulamaları ve sektörle ortak projeler ön plana çıkmaktadır. Mezunlarımız yazılım sektörünün önde gelen şirketlerinde başarıyla görev yapmaktadır.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-primary/5 border-none">
                  <CardContent className="p-6 text-center space-y-3">
                    <Clock className="w-10 h-10 text-primary mx-auto" />
                    <div className="text-3xl font-black text-foreground">4 Yıl</div>
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Eğitim Süresi</div>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/5 border-none">
                  <CardContent className="p-6 text-center space-y-3">
                    <Building2 className="w-10 h-10 text-secondary mx-auto" />
                    <div className="text-3xl font-black text-foreground">Ballıca</div>
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Kampüs</div>
                  </CardContent>
                </Card>
                <Card className="bg-accent/5 border-none">
                  <CardContent className="p-6 text-center space-y-3">
                    <BookOpen className="w-10 h-10 text-accent mx-auto" />
                    <div className="text-3xl font-black text-foreground">%30</div>
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wide">İngilizce Eğitim</div>
                  </CardContent>
                </Card>
                <Card className="bg-primary/5 border-none">
                  <CardContent className="p-6 text-center space-y-3">
                    <MapPin className="w-10 h-10 text-primary mx-auto" />
                    <div className="text-3xl font-black text-foreground">Samsun</div>
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Konum</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Vizyon & Misyon Tab */}
          <TabsContent value="misyon" className="space-y-8 animate-in fade-in-50 duration-500">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-none shadow-lg bg-gradient-to-br from-primary/10 to-transparent">
                <CardContent className="p-10 space-y-6">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-6">
                    <Target size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Misyonumuz</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Bilimsel, etik ve evrensel değerlere bağlı; analitik düşünme, problem çözme ve yaratıcılık yetkinliğine sahip yazılım mühendisleri yetiştirmek; endüstri ile iş birliği içinde araştırma-geliştirme faaliyetleri yürütmek ve toplumsal kalkınmaya katkı sağlamaktır.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg bg-gradient-to-br from-secondary/10 to-transparent">
                <CardContent className="p-10 space-y-6">
                  <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-white mb-6">
                    <Award size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Vizyonumuz</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Ulusal ve uluslararası düzeyde tanınan, yenilikçi araştırmalarıyla öne çıkan, mezunları sektörde fark yaratan ve yazılım mühendisliği alanında referans gösterilen bir bölüm olmaktır.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Yönetim Tab */}
          <TabsContent value="yonetim" className="space-y-8 animate-in fade-in-50 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Bölüm Başkanı", name: "Doç. Dr. Muammer Türkoğlu" },
                { title: "Bölüm Başkan Yardımcısı", name: "Dr. Öğr. Üyesi Özgür Tonkal" },
                { title: "Bölüm Başkan Yardımcısı", name: "Dr. Öğr. Üyesi Emel Soylu" },
              ].map((person, i) => (
                <Card key={i} className="border-border hover:border-primary/50 transition-colors shadow-sm">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-inner">
                      {person.name.split(' ').filter((n: string) => !n.includes('.')).map((n: string) => n[0]).join('').substring(0, 2)}
                    </div>
                    <div className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">{person.title}</div>
                    <h3 className="text-lg font-bold text-foreground">{person.name}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="text-secondary" />
                Bölüm Kurulu Üyeleri
              </h3>
              <Card>
                <div className="divide-y">
                  {[
                    "Doç. Dr. Muammer Türkoğlu (Başkan)",
                    "Dr. Öğr. Üyesi Özgür Tonkal (Üye)",
                    "Prof. Dr. Hüseyin Demir (Üye)",
                    "Prof. Dr. Zafer Cömert (Üye)",
                    "Doç. Dr. Abdulkadir Karacı (Üye)",
                    "Doç. Dr. Selçuk Çakmak (Üye)",
                    "Dr. Öğr. Üyesi Emel Soylu (Üye)",
                    "Dr. Öğr. Üyesi Alper Taha Karadeniz (Üye)",
                    "Dr. Öğr. Üyesi Nurettin Şenyer (Üye)",
                  ].map((member, i) => (
                    <div key={i} className="p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-accent shrink-0"></div>
                      <span className="font-medium text-foreground">{member}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Anabilim Dalları Tab */}
          <TabsContent value="anabilim" className="space-y-8 animate-in fade-in-50 duration-500">
            <div className="grid grid-cols-1 max-w-2xl mx-auto">
              {[
                {
                  title: "Yazılım Mühendisliği Anabilim Dalı",
                  desc: "Samsun Üniversitesi Yazılım Mühendisliği Bölümü bünyesindeki eğitim-öğretim ve akademik araştırma faaliyetleri tam kapsamlı olarak bu tek ve temel anabilim dalı çatısı altında profesyonelce yürütülmektedir.",
                  icon: <Code className="w-8 h-8 text-white" />
                }
              ].map((branch, i) => (
                <Card key={i} className="border-border hover:border-primary/50 transition-colors shadow-sm bg-gradient-to-br hover:shadow-md">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                      {branch.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{branch.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">{branch.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
