import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Image as ImageIcon, Calendar } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link } from "wouter";

export default function Galeria() {
  const { data: albums, isLoading } = trpc.albums.getPublished.useQuery();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-20">
        <div className="container text-center">
          <ImageIcon className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Galeria de Fotos</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Momentos especiais, eventos e o dia a dia da nossa comunidade escolar
          </p>
        </div>
      </section>

      {/* Albums Grid */}
      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : albums && albums.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {albums.map((album) => (
                <Link key={album.id} href={`/galeria/${album.id}`}>
                  <Card className="hover-lift cursor-pointer overflow-hidden">
                    {album.coverImageUrl ? (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={album.coverImageUrl}
                          alt={album.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <ImageIcon className="w-16 h-16 text-muted-foreground" />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-foreground">{album.title}</h3>
                      {album.description && (
                        <p className="text-muted-foreground mb-3 line-clamp-2">
                          {album.description}
                        </p>
                      )}
                      {album.eventDate && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(album.eventDate), "dd 'de' MMMM 'de' yyyy", {
                            locale: ptBR,
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ImageIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nenhum álbum disponível
              </h3>
              <p className="text-muted-foreground">
                Em breve compartilharemos momentos especiais da nossa escola!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Acompanhe Nossos Momentos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Registramos os melhores momentos da vida escolar dos nossos alunos. Eventos,
            apresentações, atividades e muito mais!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-2">📸</div>
                <h3 className="font-semibold mb-1 text-foreground">Eventos Especiais</h3>
                <p className="text-sm text-muted-foreground">
                  Festas, apresentações e celebrações
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-2">🎓</div>
                <h3 className="font-semibold mb-1 text-foreground">Atividades Pedagógicas</h3>
                <p className="text-sm text-muted-foreground">Projetos e aulas práticas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-2">🏆</div>
                <h3 className="font-semibold mb-1 text-foreground">Conquistas</h3>
                <p className="text-sm text-muted-foreground">
                  Premiações e reconhecimentos
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
