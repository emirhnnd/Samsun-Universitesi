import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, Briefcase, FileText, Calendar, ClipboardList, HelpCircle } from "lucide-react";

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
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Ders programları, akademik takvim, sınav programı ve staj bilgileri.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 space-y-16">

        {/* Ders Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <BookOpen size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground">Ders</h2>
              <p className="text-muted-foreground font-medium">Akademik takvim, ders ve sınav programları</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/wp-content/uploads/sites/62/2025/12/Akademik-Takvim-2025-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-akademik-takvim"
            >
              <Card className="h-full border-border hover:border-primary/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-primary w-full"></div>
                <CardContent className="p-8 space-y-4 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Calendar size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">Akademik Takvim</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">2025-2026 Eğitim-Öğretim Yılı akademik takvimi (PDF)</p>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm pt-4 border-t border-border">
                    Görüntüle <ExternalLink size={14} />
                  </div>
                </CardContent>
              </Card>
            </a>

            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-lisans-ders-programi/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-ders-programi"
            >
              <Card className="h-full border-border hover:border-secondary/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-secondary w-full"></div>
                <CardContent className="p-8 space-y-4 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                    <ClipboardList size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">Ders Programı</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">2025-2026 Güz Dönemi Lisans Ders Programı</p>
                  </div>
                  <div className="flex items-center gap-2 text-secondary font-semibold text-sm pt-4 border-t border-border">
                    Görüntüle <ExternalLink size={14} />
                  </div>
                </CardContent>
              </Card>
            </a>

            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/2025-2026-egitim-ogretim-yili-guz-donemi-ara-sinav-takvimi/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-sinav-programi"
            >
              <Card className="h-full border-border hover:border-accent/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-accent w-full"></div>
                <CardContent className="p-8 space-y-4 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <FileText size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">Sınav Programı</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">2025-2026 Güz Dönemi Ara Sınav Takvimi</p>
                  </div>
                  <div className="flex items-center gap-2 text-accent font-semibold text-sm pt-4 border-t border-border">
                    Görüntüle <ExternalLink size={14} />
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>

        {/* Staj Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
              <Briefcase size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground">Staj</h2>
              <p className="text-muted-foreground font-medium">Staj uygulaması hakkında sıkça sorulan sorular ve cevapları</p>
            </div>
          </div>

          <div className="max-w-2xl">
            <a
              href="https://yazilimmuhendisligi.samsun.edu.tr/staj-uygulamasinda-sikca-sorulan-sorular-ve-cevaplari/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-testid="link-staj-bilgileri"
            >
              <Card className="border-border hover:border-secondary/60 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-secondary to-primary w-full"></div>
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                    <HelpCircle size={30} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">Staj SSS</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">Staj uygulamasında sıkça sorulan sorular ve cevapları. Staj süreci, belgeler ve başvuru adımları hakkında detaylı bilgi.</p>
                  </div>
                  <Button size="lg" className="shrink-0 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-full px-6 ml-4" asChild>
                    <span>
                      Görüntüle <ExternalLink className="ml-2 w-4 h-4" />
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>

      </div>
    </PageLayout>
  );
}
