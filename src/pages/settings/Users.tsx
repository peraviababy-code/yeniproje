import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users as UsersIcon, UserPlus, Upload, Download } from "lucide-react";

export default function Users() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-glass backdrop-blur-glass rounded-xl p-6 border border-card-border shadow-glass">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Kullanıcı Yönetimi
            </h1>
            <p className="text-muted-foreground">
              Kullanıcıları ekleyin, düzenleyin ve yönetin
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Excel'den Aktar
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Excel'e Aktar
            </Button>
            <Button variant="default" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Yeni Kullanıcı
            </Button>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <Card className="text-center py-12">
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-muted/20">
              <UsersIcon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Kullanıcı Yönetimi Geliştiriliyor
              </h3>
              <p className="text-muted-foreground max-w-md">
                Kullanıcıları Excel'den aktarabilir, sistemde düzenleyebilir ve 
                dışa aktarabileceksiniz.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}