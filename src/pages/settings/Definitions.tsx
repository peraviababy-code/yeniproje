import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tags, Settings, Plus } from "lucide-react";

export default function Definitions() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-glass backdrop-blur-glass rounded-xl p-6 border border-card-border shadow-glass">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Tanımlamalar
            </h1>
            <p className="text-muted-foreground">
              Sistem tanımlarını ve kategorileri yönetin
            </p>
          </div>
          <Button variant="default" className="gap-2">
            <Plus className="h-4 w-4" />
            Yeni Tanım
          </Button>
        </div>
      </div>

      {/* Coming Soon */}
      <Card className="text-center py-12">
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-muted/20">
              <Settings className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Tanımlamalar Geliştiriliyor
              </h3>
              <p className="text-muted-foreground max-w-md">
                Sistem genelinde kullanılacak kategoriler, etiketler ve 
                tanımlamaları yönetebileceksiniz.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}