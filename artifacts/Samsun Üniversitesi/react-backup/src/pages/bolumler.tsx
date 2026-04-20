import PageLayout from "@/components/layout/PageLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  ExternalLink,
  BookOpen,
  Briefcase,
  FileText,
  Calendar,
  ClipboardList,
  HelpCircle,
  GraduationCap,
  Globe,
  BookMarked,
} from "lucide-react";

interface LinkCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: "primary" | "secondary" | "accent";
  testId?: string;
}

function LinkCard({ href, icon, title, description, accent, testId }: LinkCardProps) {
  const colorMap = {
    primary: {
      border: "hover:border-primary/60",
      bar: "bg-primary",
      icon: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white",
      title: "group-hover:text-primary",
      footer: "text-primary",
    },
    secondary: {
      border: "hover:border-secondary/60",
      bar: "bg-secondary",
      icon: "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white",
      title: "group-hover:text-secondary",
      footer: "text-secondary",
    },
    accent: {
      border: "hover:border-accent/60",
      bar: "bg-accent",
      icon: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
      title: "group-hover:text-accent",
      footer: "text-accent",
    },
  };
  const c = colorMap[accent];

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group" data-testid={testId}>
      <Card className={`h-full border-border ${c.border} hover:shadow-lg transition-all duration-300 overflow-hidden`}>
        <div className={`h-2 ${c.bar} w-full`}></div>
        <CardContent className="p-8 space-y-4 flex flex-col h-full">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${c.icon}`}>
            {icon}
          </div>
          <div className="flex-1">
            <h3 className={`text-xl font-bold text-foreground mb-2 transition-colors ${c.title}`}>{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          </div>
          <div className={`flex items-center gap-2 font-semibold text-sm pt-4 border-t border-border ${c.footer}`}>
            Görüntüle <ExternalLink size={14} />
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

function WideCard({
  href,
  icon,
  title,
  description,
  accent,
  testId,
}: LinkCardProps) {
  const colorMap = {
    primary: {
      border: "hover:border-primary/60",
      bar: "from-primary to-secondary",
      icon: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white",
      title: "group-hover:text-primary",
      link: "text-primary",
    },
    secondary: {
      border: "hover:border-secondary/60",
      bar: "from-secondary to-primary",
      icon: "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white",
      title: "group-hover:text-secondary",
      link: "text-secondary",
    },
    accent: {
      border: "hover:border-accent/60",
      bar: "from-accent to-primary",
      icon: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
      title: "group-hover:text-accent",
      link: "text-accent",
    },
  };
  const c = colorMap[accent];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group"
      data-testid={testId}
    >
      <Card className={`border-border ${c.border} hover:shadow-lg transition-all duration-300 overflow-hidden`}>
        <div className={`h-2 bg-gradient-to-r ${c.bar} w-full`}></div>
        <CardContent className="p-8 flex items-start gap-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${c.icon}`}>
            {icon}
          </div>
          <div>
            <h3 className={`text-xl font-bold text-foreground mb-2 transition-colors ${c.title}`}>{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
            <div className={`flex items-center gap-2 font-semibold text-sm mt-4 ${c.link}`}>
              Görüntüle <ExternalLink size={14} />
            </div>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

export default function Egitim() {
  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="0,0 100,0 50,100" fill="#F97316" />
            <polygon points="0,100 100,100 50,0" fill="#00B4D8" opacity="0.5" />
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Eğitim</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">
              Lisans, lisansüstü, staj, çift anadal ve Erasmus programları hakkında tüm bilgiler.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <Tabs defaultValue="lisans" className="w-full">
          <div className="overflow-x-auto pb-2 mb-10">
            <TabsList className="inline-flex w-auto min-w-full h-auto p-2 bg-muted/50 rounded-2xl gap-1">
              <TabsTrigger
                value="lisans"
                className="text-sm py-3 px-5 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold whitespace-nowrap"
              >
                <BookOpen size={16} className="mr-2" /> Lisans
              </TabsTrigger>
              <TabsTrigger
                value="lisansustu"
                className="text-sm py-3 px-5 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold whitespace-nowrap"
              >
                <GraduationCap size={16} className="mr-2" /> Lisansüstü
              </TabsTrigger>
              <TabsTrigger
                value="staj"
                className="text-sm py-3 px-5 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold whitespace-nowrap"
              >
                <Briefcase size={16} className="mr-2" /> Staj
              </TabsTrigger>
              <TabsTrigger
                value="cift-anadal"
                className="text-sm py-3 px-5 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold whitespace-nowrap"
              >
                <BookMarked size={16} className="mr-2" /> Çift Anadal
              </TabsTrigger>
              <TabsTrigger
                value="erasmus"
                className="text-sm py-3 px-5 rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-semibold whitespace-nowrap"
              >
                <Globe size={16} className="mr-2" /> Erasmus
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Lisans */}
          <TabsContent value="lisans" className="animate-in fade-in-50 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Lisans</h2>
              <p className="text-muted-foreground font-medium">Akademik takvim, ders ve sınav programları</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <LinkCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/wp-content/uploads/sites/62/2025/12/Akademik-Takvim-2025-2026.pdf"
                icon={<Calendar size={26} />}
                title="Akademik Takvim"
                description="2025-2026 Eğitim-Öğretim Yılı Lisans Akademik Takvimi (PDF)"
                accent="primary"
                testId="link-lisans-takvim"
              />
              <LinkCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-lisans-ders-programi/"
                icon={<ClipboardList size={26} />}
                title="Ders Programı"
                description="2025-2026 Güz Dönemi Lisans Ders Programı"
                accent="secondary"
                testId="link-lisans-ders"
              />
              <LinkCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-ara-sinav-takvimi/"
                icon={<FileText size={26} />}
                title="Sınav Programı"
                description="2025-2026 Güz Dönemi Ara Sınav Takvimi"
                accent="accent"
                testId="link-lisans-sinav"
              />
            </div>
          </TabsContent>

          {/* Lisansüstü */}
          <TabsContent value="lisansustu" className="animate-in fade-in-50 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Lisansüstü</h2>
              <p className="text-muted-foreground font-medium">Yüksek lisans akademik takvim ve ders programı</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
              <LinkCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/wp-content/uploads/sites/62/2025/12/Akademik-Takvim-Lisansustu-Egitim-Enstitusu-2025-2026.pdf"
                icon={<Calendar size={26} />}
                title="Akademik Takvim"
                description="2025-2026 Lisansüstü Eğitim Enstitüsü Akademik Takvimi (PDF)"
                accent="secondary"
                testId="link-lisansustu-takvim"
              />
              <LinkCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-yuksek-lisans-ders-programi/"
                icon={<ClipboardList size={26} />}
                title="Ders Programı"
                description="2025-2026 Güz Dönemi Yüksek Lisans Ders Programı"
                accent="primary"
                testId="link-lisansustu-ders"
              />
            </div>
          </TabsContent>

          {/* Staj */}
          <TabsContent value="staj" className="animate-in fade-in-50 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Staj</h2>
              <p className="text-muted-foreground font-medium">Staj uygulaması hakkında sıkça sorulan sorular ve cevapları</p>
            </div>
            <div className="max-w-2xl">
              <WideCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/staj-uygulamasinda-sikca-sorulan-sorular-ve-cevaplari/"
                icon={<HelpCircle size={30} />}
                title="Staj SSS"
                description="Staj uygulamasında sıkça sorulan sorular ve cevapları. Staj süreci, belgeler ve başvuru adımları hakkında detaylı bilgi."
                accent="accent"
                testId="link-staj-bilgileri"
              />
            </div>
          </TabsContent>

          {/* Çift Anadal */}
          <TabsContent value="cift-anadal" className="animate-in fade-in-50 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Çift Anadal</h2>
              <p className="text-muted-foreground font-medium">İki lisans programını eş zamanlı yürütme imkânı</p>
            </div>
            <div className="max-w-2xl">
              <WideCard
                href="https://oidb.samsun.edu.tr/cift-anadal/"
                icon={<BookMarked size={30} />}
                title="Çift Anadal Programı"
                description="Çift anadal programı kapsamında iki lisans diploması alma imkânı. Başvuru koşulları, süreç ve gerekli belgeler hakkında bilgi edinin."
                accent="primary"
                testId="link-cift-anadal"
              />
            </div>
          </TabsContent>

          {/* Erasmus */}
          <TabsContent value="erasmus" className="animate-in fade-in-50 duration-300">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Erasmus</h2>
              <p className="text-muted-foreground font-medium">Uluslararası değişim programı hakkında bilgiler</p>
            </div>
            <div className="max-w-2xl">
              <WideCard
                href="https://yazilimmuhendisligi.samsun.edu.tr/eraamus-programi/"
                icon={<Globe size={30} />}
                title="Erasmus Programı"
                description="Avrupa'daki partner üniversitelerde bir dönem eğitim alma fırsatı. Başvuru takvimi, anlaşmalı üniversiteler ve burs bilgileri için tıklayın."
                accent="secondary"
                testId="link-erasmus"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
