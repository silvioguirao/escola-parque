import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Calendar, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link, useParams } from "wouter";
import React from "react";

export default function NoticiaDetalhes() {
  const { slug } = useParams();
  const { data: noticia, isLoading, error } = trpc.news.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <PublicHeader />
        <div className="flex items-center justify-center flex-1">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <PublicFooter />
      </div>
    );
  }

  if (!noticia) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <PublicHeader />
        <div className="flex items-center justify-center flex-1">
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-foreground mb-4">Notícia não encontrada</h2>
            <Link href="/noticias">
              <Button>Voltar para notícias</Button>
            </Link>
          </div>
        </div>
        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />

      {/* Article Header */}
      <article className="py-12">
        <div className="container max-w-4xl">
          <Link href="/noticias">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar para notícias
            </Button>
          </Link>

          <div className="mb-6">
            <Badge className={getCategoryColor(noticia.category)}>
              {getCategoryLabel(noticia.category)}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{noticia.title}</h1>

          {noticia.excerpt && (
            <p className="text-xl text-muted-foreground mb-6">{noticia.excerpt}</p>
          )}

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            {noticia.publishedAt && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {format(new Date(noticia.publishedAt), "dd 'de' MMMM 'de' yyyy", {
                  locale: ptBR,
                })}
              </div>
            )}
          </div>

          {noticia.coverImageUrl && (
            <div className="mb-8 rounded-lg overflow-hidden">
              <img
                src={noticia.coverImageUrl}
                alt={noticia.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Article Content - Render HTML from TipTap */}
          <div
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-li:text-foreground prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: noticia.content }}
          />
        </div>
      </article>

      <PublicFooter />
    </div>
  );
}
