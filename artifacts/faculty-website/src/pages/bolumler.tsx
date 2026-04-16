import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, BookOpen, Briefcase, FileText, Calendar, ClipboardList, HelpCircle, GraduationCap, Globe, BookMarked } from "lucide-react";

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

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
}

function SectionHeader({ icon, title, subtitle, color }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <h2 className="text-3xl font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground font-medium">{subtitle}</p>
      </div>
    </div>
  );
}

export default function Egitim() {
  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="0,0 100,0 50,100" fill="#F97316"/>
            <polygon points="0,100 100,100 50,0" fill="#00B4D8" opacity="0.5"/>
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Eğitim</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">
              Lisans ve lisansüstü ders programları, staj, çift anadal ve Erasmus bilgileri.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 space-y-20">

        {/* Lisans / Ders Section */}
        <section>
          <SectionHeader
            icon={<BookOpen size={28} />}
            title="Lisans"
            subtitle="Akademik takvim, ders ve sınav programları"
            color="bg-primary/10 text-primary"
          />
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
        </section>

        {/* Lisansüstü Section */}
        <section>
          <SectionHeader
            icon={<GraduationCap size={28} />}
            title="Lisansüstü"
            subtitle="Yüksek lisans akademik takvim ve ders programı"
            color="bg-secondary/10 text-secondary"
          />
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
        </section>

        {/* Staj Section */}
        <section>
          <SectionHeader
            icon={<Briefcase size={28} />}
            title="Staj"
            subtitle="Staj uygulaması hakkında sıkça sorulan sorular ve cevapları"
            color="bg-accent/10 text-accent"
          />
          <div className="max-w-2xl">
            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/staj-uygulamasinda-sikca-sorulan-sorular-ve-cevaplari/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-staj-bilgileri"
            >
              <Card className="border-border hover:border-accent/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-accent to-primary w-full"></div>
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <HelpCircle size={30} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">Staj SSS</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Staj uygulamasında sıkça sorulan sorular ve cevapları. Staj süreci, belgeler ve başvuru adımları hakkında detaylı bilgi.
                    </p>
                    <div className="flex items-center gap-2 text-accent font-semibold text-sm mt-4">
                      Görüntüle <ExternalLink size={14} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>

        {/* Çift Anadal Section */}
        <section>
          <SectionHeader
            icon={<BookMarked size={28} />}
            title="Çift Anadal"
            subtitle="İki lisans programını eş zamanlı yürütme imkânı"
            color="bg-primary/10 text-primary"
          />
          <div className="max-w-2xl">
            <a
              href="https://oidb.samsun.edu.tr/cift-anadal/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-cift-anadal"
            >
              <Card className="border-border hover:border-primary/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-secondary w-full"></div>
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <BookMarked size={30} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">Çift Anadal Programı</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Çift anadal programı kapsamında iki lisans diploması alma imkânı. Başvuru koşulları, süreç ve gerekli belgeler hakkında bilgi edinin.
                    </p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm mt-4">
                      Görüntüle <ExternalLink size={14} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>

        {/* Erasmus Section */}
        <section>
          <SectionHeader
            icon={<Globe size={28} />}
            title="Erasmus"
            subtitle="Uluslararası değişim programı hakkında bilgiler"
            color="bg-secondary/10 text-secondary"
          />
          <div className="max-w-2xl">
            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/eraamus-programi/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-erasmus"
            >
              <Card className="border-border hover:border-secondary/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-secondary to-accent w-full"></div>
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                    <Globe size={30} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">Erasmus Programı</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Avrupa'daki partner üniversitelerde bir dönem eğitim alma fırsatı. Başvuru takvimi, anlaşmalı üniversiteler ve burs bilgileri için tıklayın.
                    </p>
                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm mt-4">
                      Görüntüle <ExternalLink size={14} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>

      </div>
    </PageLayout>
  );
}
