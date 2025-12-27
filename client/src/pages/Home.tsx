import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Play,
  School,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Matrículas abertas",
      subtitle: "Mais de 21.000 metros de infraestrutura para seu filho",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop",
      cta: "Matricule-se",
    },
    {
      title: "Educação Multilíngue",
      subtitle: "Preparando alunos para o mundo globalizado",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=600&fit=crop",
      cta: "Saiba mais",
    },
    {
      title: "Espaços Criativos",
      subtitle: "Ambientes projetados para estimular o aprendizado",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&h=600&fit=crop",
      cta: "Conheça",
    },
  ];

  const differentials = [
    {
      icon: Building2,
      title: "21.000 m² de infraestrutura",
      description:
        "Ampla infraestrutura, auditório e qualidade de ensino reconhecida em auxílio aos estudos.",
    },
    {
      icon: Globe,
      title: "Ensino Multilíngue",
      description:
        "A partir dos 2 anos de idade, os alunos têm aulas diárias na língua inglesa e Z vezes na semana na língua espanhola.",
    },
    {
      icon: Clock,
      title: "Horário ampliado",
      description:
        "Possibilidade de atendimento em período prolongado dos alunos que suporte e acompanhamento necessários.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />

      {/* Hero Section with Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
            </div>
            <div className="relative container h-full flex items-center">
              <div className="max-w-2xl text-white">
                <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-white/90">{slide.subtitle}</p>
                <Link href="/matricula">
                  <Button
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6 shadow-elegant-lg"
                  >
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Campaign Banner */}
      <section className="bg-gradient-to-r from-primary to-primary/90 py-6">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-2">CAMPEDÁ da Olimpíada Brasileira de Robótica (OBR)</h2>
              <p className="text-lg text-white/90">Parabéns BAZINGA - Campeões Nacionais</p>
            </div>
            <div className="w-48 h-32 bg-white/10 rounded-lg flex items-center justify-center">
              <School className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Escolha a Escola do Parque
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Uma instituição comprometida com a excelência educacional e o desenvolvimento integral
            dos nossos alunos.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentials.map((item, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors hover-lift">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-elegant-lg group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&h=675&fit=crop"
                alt="Vídeo institucional"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center transition-colors">
                  <Play className="w-8 h-8 text-primary ml-1" />
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <h3 className="text-2xl font-bold mb-2 text-foreground">
                Conheça nossa estrutura e metodologia
              </h3>
              <p className="text-muted-foreground">
                Assista ao vídeo e descubra como preparamos nossos alunos para o futuro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Oxford Certification Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Você e seu filho preparados para o mercado de trabalho!
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Certificação Oxford Test of English for Schools. Nossos alunos têm acesso a
                certificação internacional reconhecida mundialmente, preparando-os para um futuro
                profissional de sucesso em língua inglesa certificada, e avaliação pela
                Universidade de Oxford.
              </p>
              <p className="text-muted-foreground mb-8">
                Certificação alinhada com o Quadro Europeu Comum de Referência para Línguas (CEFR),
                níveis A1, A2, B1 e B2.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Saiba mais
              </Button>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-12 text-white shadow-elegant-lg">
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-4">Certificação</h3>
                <h4 className="text-5xl font-bold mb-6">OXFORD TEST</h4>
                <h5 className="text-2xl font-semibold mb-8">OF ENGLISH FOR SCHOOLS</h5>
                <div className="w-24 h-24 rounded-full bg-white/20 mx-auto mb-6 flex items-center justify-center">
                  <BookOpen className="w-12 h-12" />
                </div>
                <p className="text-lg font-semibold">Approved Test Centre</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Spaces Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-elegant-lg">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop"
                alt="Espaços criativos"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Espaços criativos e colaborativos
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Salas para atividades criativas e colaborativas. Salas para atividades de
                Tecnologia, Robótica e Audiovisual. Salas para atividades de Artes, Música e
                Teatro, de debates, de convivência e laboratórios de Química, de Física e de
                Biologia, além do Espaço Maker.
              </p>
              <p className="text-muted-foreground mb-8">
                Além disso, temos quadras poliesportivas, piscinas, de atividades de arte e
                convivência, de laboratórios de Química, Física e Biologia, além do Espaço Maker e
                materiais de uso do Período Integral.
              </p>
              <Link href="/sobre">
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold">
                  Conheça nossa estrutura
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Nossos Parceiros
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-24 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 hover:shadow-md transition-shadow"
              >
                <div className="w-full h-full bg-muted/20 rounded flex items-center justify-center">
                  <School className="w-12 h-12 text-muted-foreground/40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Está pronto para você?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Venha conhecer nossa estrutura e descubra como podemos contribuir para o
            desenvolvimento do seu filho.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/matricula">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6"
              >
                Agendar visita
              </Button>
            </Link>
            <Link href="/contato">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8 py-6"
              >
                Entre em contato
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
