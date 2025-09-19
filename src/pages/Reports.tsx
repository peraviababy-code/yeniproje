import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, PlusCircle } from "lucide-react";

export default function Reports() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-glass backdrop-blur-glass rounded-xl p-6 border border-card-border shadow-glass">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Raporlar
            </h1>
            <p className="text-muted-foreground">
              Verilerinizi analiz edin ve raporlar oluşturun
            </p>
          </div>
          <Button variant="default" className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Yeni Rapor
          </Button>
        </div>
      </div>

      {/* Coming Soon */}
      <Card className="text-center py-12">
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-muted/20">
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Raporlama Modülü Geliştiriliyor
              </h3>
              <p className="text-muted-foreground max-w-md">
                Excel verilerinizi yükleyip, güçlü raporlar oluşturabileceğiniz 
                bu bölüm yakında hazır olacak.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}