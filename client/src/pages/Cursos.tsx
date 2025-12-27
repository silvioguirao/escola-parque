import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { BookOpen, Users } from "lucide-react";
import { Link } from "wouter";

export default function Cursos() {
  const { data: courses, isLoading } = trpc.courses.getActive.useQuery();

  const getLevelLabel = (level: string) => {
    switch (level) {
      case "infantil":
        return "Educação Infantil";
      case "fundamental1":
        return "Fundamental I";
      case "fundamental2":
        return "Fundamental II";
      case "medio":
        return "Ensino Médio";
      default:
        return level;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "infantil":
        return "bg-pink-100 text-pink-800";
      case "fundamental1":
        return "bg-blue-100 text-blue-800";
      case "fundamental2":
        return "bg-purple-100 text-purple-800";
      case "medio":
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
          <BookOpen className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossos Cursos</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Conheça nossos níveis de ensino e a metodologia que prepara alunos para o futuro
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : courses && courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {courses.map((course) => (
                <Card key={course.id} className="hover-lift overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
                    {course.imageUrl && (
                      <div className="lg:col-span-2 aspect-video lg:aspect-auto overflow-hidden">
                        <img
                          src={course.imageUrl}
                          alt={course.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardContent className={`p-6 flex flex-col ${course.imageUrl ? 'lg:col-span-3' : 'lg:col-span-5'}`}>
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className={getLevelColor(course.level)}>
                          {getLevelLabel(course.level)}
                        </Badge>
                        {course.ageRange && (
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {course.ageRange}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-3 text-foreground">{course.name}</h3>
                      
                      <p className="text-muted-foreground mb-6 flex-grow">
                        {course.description}
                      </p>

                      <div className="flex gap-3">
                        <Link href={`/cursos/${course.slug}`}>
                          <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Ver detalhes
                          </Button>
                        </Link>
                        <Link href="/matricula">
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            Matricule-se
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nenhum curso disponível
              </h3>
              <p className="text-muted-foreground">
                Em breve teremos informações sobre nossos cursos!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Diferenciais da Nossa Metodologia
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Ensino Multilíngue</h3>
                <p className="text-muted-foreground">
                  Inglês e espanhol integrados ao currículo desde a educação infantil
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Metodologia Ativa</h3>
                <p className="text-muted-foreground">
                  Aprendizado baseado em projetos e resolução de problemas reais
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🤝</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Desenvolvimento Integral</h3>
                <p className="text-muted-foreground">
                  Foco no desenvolvimento cognitivo, emocional e social dos alunos
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para fazer parte da nossa comunidade?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Agende uma visita e conheça nossa estrutura e metodologia de ensino
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/matricula">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8"
              >
                Matricule-se agora
              </Button>
            </Link>
            <Link href="/contato">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8"
              >
                Agendar visita
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
