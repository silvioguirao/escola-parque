import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link } from "wouter";

export default function Noticias() {
  const { data: news, isLoading } = trpc.news.getPublished.useQuery();

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "announcement":
        return "Comunicado";
      case "event":
        return "Evento";
      case "achievement":
        return "Conquista";
      default:
        return "Geral";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "announcement":
        return "bg-blue-100 text-blue-800";
      case "event":
        return "bg-purple-100 text-purple-800";
      case "achievement":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-20">
        <div className="container text-center">
          <Calendar className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Notícias e Comunicados</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Fique por dentro das últimas novidades, eventos e conquistas da Escola do Parque
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : news && news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <Link key={item.id} href={`/noticias/${item.slug}`}>
                  <Card className="hover-lift cursor-pointer h-full overflow-hidden">
                    {item.coverImageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={item.coverImageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={getCategoryColor(item.category)}>
                          {getCategoryLabel(item.category)}
                        </Badge>
                        {item.publishedAt && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {format(new Date(item.publishedAt), "dd/MM/yyyy", { locale: ptBR })}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-foreground line-clamp-2">
                        {item.title}
                      </h3>
                      {item.excerpt && (
                        <p className="text-muted-foreground line-clamp-3">{item.excerpt}</p>
                      )}
                      <span className="text-sm text-primary font-medium mt-2 inline-block">
                        Ler mais →
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nenhuma notícia publicada
              </h3>
              <p className="text-muted-foreground">
                Em breve teremos novidades para compartilhar com você!
              </p>
            </div>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
