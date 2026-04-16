import PageLayout from "@/components/layout/PageLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone } from "lucide-react";

const academics = [
  { title: "Doç. Dr.", name: "Muammer Türkoğlu", dept: "Yazılım Mühendisliği", role: "Bölüm Başkanı" },
  { title: "Dr. Öğr. Üyesi", name: "Emel Soylu", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Dr. Öğr. Üyesi", name: "Özgür Tonkal", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Prof. Dr.", name: "Hüseyin Demir", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Prof. Dr.", name: "Zafer Cömert", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Doç. Dr.", name: "Abdulkadir Karacı", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Doç. Dr.", name: "Selçuk Çakmak", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Dr. Öğr. Üyesi", name: "Alper Taha Karadeniz", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Dr. Öğr. Üyesi", name: "Nurettin Şenyer", dept: "Yazılım Mühendisliği", role: "Öğretim Üyesi" },
  { title: "Arş. Gör.", name: "Deniz Bora Küçük", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
  { title: "Arş. Gör.", name: "Ferhat Arat", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
  { title: "Arş. Gör.", name: "Furkancan Demircan", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
  { title: "Arş. Gör.", name: "İlker Gür", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
  { title: "Arş. Gör.", name: "Ömer Durmuş", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
  { title: "Arş. Gör.", name: "Sarp Çoban", dept: "Yazılım Mühendisliği", role: "Öğretim Elemanı" },
];

const admins = [
  { title: "Bölüm Sekreteri", name: "Selda Karga", dept: "İdari Personel" },
];

function PersonCard({ person, index }: { person: { title: string; name: string; dept: string; role?: string }; index: number }) {
  const colors = [
    "from-primary to-blue-600",
    "from-secondary to-purple-800",
    "from-accent to-orange-600",
    "from-emerald-500 to-teal-700",
    "from-rose-500 to-red-700",
    "from-cyan-500 to-teal-600",
    "from-violet-500 to-purple-700",
    "from-amber-500 to-yellow-600",
  ];
  const colorClass = colors[index % colors.length];

  const initials = person.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .substring(0, 2);

  return (
    <Card className="overflow-hidden border-border/50 hover:shadow-md transition-shadow group">
      <CardContent className="p-0">
        <div className="p-6 flex flex-col items-center text-center">
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-br ${colorClass} text-white flex items-center justify-center text-3xl font-bold shadow-lg mb-4 transform group-hover:scale-105 transition-transform duration-300`}
          >
            {initials}
          </div>
          <div className="text-sm font-bold text-muted-foreground mb-1">{person.title}</div>
          <h3 className="text-lg font-bold text-foreground mb-2">{person.name}</h3>
          <Badge variant="outline" className="bg-muted text-muted-foreground border-none font-semibold mb-4">
            {person.dept}
          </Badge>
          <div className="w-full pt-4 mt-auto border-t border-border flex justify-center gap-4 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-1 text-xs font-medium">
              <Mail size={14} /> E-Posta
            </a>
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-1 text-xs font-medium">
              <Phone size={14} /> Dahili
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Personel() {
  return (
    <PageLayout>
      <div className="bg-foreground text-white py-16 lg:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(#00B4D8 2px, transparent 2px)",
            backgroundSize: "30px 30px",
          }}
        ></div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Personel</h1>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Yazılım Mühendisliği Bölümü akademik ve idari personel listesi.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <Tabs defaultValue="akademik" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-auto p-1.5 bg-muted/50 rounded-xl">
              <TabsTrigger
                value="akademik"
                className="text-base py-2.5 rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-bold"
                data-testid="tab-akademik"
              >
                Akademik Personel
              </TabsTrigger>
              <TabsTrigger
                value="idari"
                className="text-base py-2.5 rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-bold"
                data-testid="tab-idari"
              >
                İdari Personel
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="akademik" className="animate-in fade-in-50 duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {academics.map((person, i) => (
                <PersonCard key={i} person={person} index={i} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="idari" className="animate-in fade-in-50 duration-500">
            <div className="max-w-xs">
              {admins.map((person, i) => (
                <PersonCard key={i} person={person} index={i + 2} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
