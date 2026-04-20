import PageLayout from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Printer, Mail, Send, Globe } from "lucide-react";

export default function Iletisim() {
  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="100" y2="100" stroke="#00B4D8" strokeWidth="2"/>
            <line x1="0" y1="20" x2="100" y2="120" stroke="#6B21A8" strokeWidth="2"/>
            <line x1="0" y1="40" x2="100" y2="140" stroke="#F97316" strokeWidth="2"/>
            <line x1="0" y1="60" x2="100" y2="160" stroke="#00B4D8" strokeWidth="2"/>
            <line x1="0" y1="80" x2="100" y2="180" stroke="#6B21A8" strokeWidth="2"/>
          </svg>
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">İletişim</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Yazılım Mühendisliği Bölümü ile iletişime geçin.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">İletişim Bilgileri</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <Card className="border-none shadow-md bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Adres</h3>
                      <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                        Samsun Üniversitesi<br />
                        Mühendislik Fakültesi<br />
                        Yazılım Mühendisliği Bölümü<br />
                        Ballıca Kampüsü<br />
                        55420 İlkadım / Samsun
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">E-Posta</h3>
                      <a
                        href="mailto:yazilimmuh@samsun.edu.tr"
                        className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors block mb-1"
                      >
                        yazilimmuh@samsun.edu.tr
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Telefon</h3>
                      <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                        0 (362) 457 60 00
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Globe size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Web Sitesi</h3>
                      <a
                        href="https://yazilimmuhendisligi.samsun.edu.tr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm font-medium hover:text-primary transition-colors block"
                      >
                        yazilimmuhendisligi.samsun.edu.tr
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card className="overflow-hidden border-none shadow-lg">
              <div className="h-[300px] w-full bg-muted relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                  }}
                ></div>
                <div className="text-center relative z-10">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Ballıca Kampüsü</p>
                  <p className="text-muted-foreground text-sm mt-1">İlkadım / Samsun</p>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="border-none shadow-xl bg-white h-full">
              <CardContent className="p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-foreground mb-8">Bize Mesaj Gönderin</h2>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground">Adınız</label>
                      <Input placeholder="Adınız" className="bg-muted/50 border-none focus-visible:ring-primary h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground">Soyadınız</label>
                      <Input placeholder="Soyadınız" className="bg-muted/50 border-none focus-visible:ring-primary h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">E-Posta Adresiniz</label>
                    <Input type="email" placeholder="ornek@samsun.edu.tr" className="bg-muted/50 border-none focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Konu</label>
                    <Input placeholder="Mesajınızın konusu" className="bg-muted/50 border-none focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Mesajınız</label>
                    <Textarea
                      placeholder="Detaylı mesajınızı buraya yazın..."
                      className="min-h-[160px] bg-muted/50 border-none focus-visible:ring-primary resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl text-lg mt-4"
                    data-testid="button-submit-contact"
                  >
                    Mesajı Gönder <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
