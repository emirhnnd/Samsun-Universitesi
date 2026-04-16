import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Code2, Users, Cpu, Globe } from "lucide-react";

export default function Bolumler() {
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
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Bölümlerimiz</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Geleceğin teknolojilerini üreten, yenilikçi ve araştırmacı mühendislik bölümleri.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden border-none shadow-xl">
            <div className="h-32 bg-gradient-to-r from-primary via-secondary to-accent relative">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              <div className="absolute -bottom-10 left-8">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center text-primary transform rotate-12">
                  <Code2 size={40} className="-rotate-12" />
                </div>
              </div>
            </div>
            
            <CardContent className="pt-16 pb-10 px-8 lg:px-12 space-y-8">
              <div>
                <div className="text-sm font-bold text-primary mb-2 uppercase tracking-widest">Lisans Programı</div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Yazılım Mühendisliği</h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Yazılım Mühendisliği bölümü, modern yazılım geliştirme süreçlerine hakim, yapay zeka, veri bilimi ve siber güvenlik gibi güncel teknolojilerde yetkin, analitik düşünme becerisine sahip profesyonel yazılım mühendisleri yetiştirmeyi amaçlamaktadır.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-border">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-muted-foreground font-semibold">
                    <Users size={18} className="text-secondary" /> Bölüm Başkanı
                  </div>
                  <div className="font-bold text-foreground">Prof. Dr. Müslüm Bozyiğit</div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-muted-foreground font-semibold">
                    <Cpu size={18} className="text-accent" /> Eğitim Dili
                  </div>
                  <div className="font-bold text-foreground">Türkçe (%30 İngilizce)</div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-muted-foreground font-semibold">
                    <Globe size={18} className="text-primary" /> Süre
                  </div>
                  <div className="font-bold text-foreground">4 Yıl (8 Yarıyıl)</div>
                </div>
              </div>
              
              <div className="flex justify-end pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-full" asChild data-testid="button-dept-external">
                  <a href="http://yazilimmuhendisligi.samsun.edu.tr/" target="_blank" rel="noopener noreferrer">
                    Bölüm Web Sitesi
                    <ExternalLink className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}