import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, FileSpreadsheet, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Toplam Kullanıcı",
      value: "24",
      icon: Users,
      trend: "+12%",
      description: "Bu ay",
    },
    {
      title: "Aktif Raporlar",
      value: "156",
      icon: BarChart3,
      trend: "+5%",
      description: "Bu hafta",
    },
    {
      title: "Excel Dosyaları",
      value: "89",
      icon: FileSpreadsheet,
      trend: "+8%",
      description: "İşlendi",
    },
    {
      title: "Büyüme",
      value: "23%",
      icon: TrendingUp,
      trend: "+2%",
      description: "Bu çeyrek",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-glass backdrop-blur-glass rounded-xl p-6 border border-card-border shadow-glass">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Gerçek Kozmetik Raporlama sistemine hoş geldiniz
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:scale-105 transition-smooth cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="flex items-center text-xs">
                  <span className="text-success font-medium">{stat.trend}</span>
                  <span className="text-muted-foreground ml-1">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Coming Soon Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Yakında Gelecek Özellikler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/20 border border-card-border">
              <h3 className="font-semibold text-foreground mb-2">📊 Gelişmiş Raporlama</h3>
              <p className="text-sm text-muted-foreground">
                Excel verilerinizi görselleştirin ve detaylı analizler yapın
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-card-border">
              <h3 className="font-semibold text-foreground mb-2">👥 Kullanıcı Yönetimi</h3>
              <p className="text-sm text-muted-foreground">
                Ekibinizi yönetin, roller atayın ve izinleri kontrol edin
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-card-border">
              <h3 className="font-semibold text-foreground mb-2">📁 Excel İçe/Dışa Aktarım</h3>
              <p className="text-sm text-muted-foreground">
                Excel dosyalarınızı kolayca yükleyin ve raporlarınızı indirin
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20 border border-card-border">
              <h3 className="font-semibold text-foreground mb-2">🔐 Güvenli Veri Saklama</h3>
              <p className="text-sm text-muted-foreground">
                Verileriniz güvenli bir şekilde saklanır ve yedeklenir
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}