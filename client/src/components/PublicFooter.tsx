import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Link } from "wouter";

export default function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Escola do Parque</h3>
            <p className="text-sm text-primary-foreground/90 mb-4">
              Educação de excelência com mais de 21.000 metros de infraestrutura dedicada ao
              desenvolvimento integral dos nossos alunos.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sobre">
                  <span className="text-primary-foreground/90 hover:text-primary-foreground cursor-pointer transition-colors">
                    Sobre a Escola
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/cursos">
                  <span className="text-primary-foreground/90 hover:text-primary-foreground cursor-pointer transition-colors">
                    Cursos e Níveis
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/noticias">
                  <span className="text-primary-foreground/90 hover:text-primary-foreground cursor-pointer transition-colors">
                    Notícias
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/galeria">
                  <span className="text-primary-foreground/90 hover:text-primary-foreground cursor-pointer transition-colors">
                    Galeria de Fotos
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contato">
                  <span className="text-primary-foreground/90 hover:text-primary-foreground cursor-pointer transition-colors">
                    Contato
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-bold text-lg mb-4">Níveis de Ensino</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/90">Educação Infantil</li>
              <li className="text-primary-foreground/90">Ensino Fundamental I</li>
              <li className="text-primary-foreground/90">Ensino Fundamental II</li>
              <li className="text-primary-foreground/90">Ensino Médio</li>
              <li className="text-primary-foreground/90">Ensino Multilíngue</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/90">
                  Rua Eng. Fábio Roberto Barnabé, 3400 - Indaiatuba/SP
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-primary-foreground/90">(19) 3834-8883</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-primary-foreground/90">contato@escoladoparque.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/80">
            © {currentYear} Escola do Parque. Todos os direitos reservados.
          </p>
          <p className="text-xs text-primary-foreground/70 mt-2">
            Desenvolvido com excelência para uma educação de qualidade.
          </p>
        </div>
      </div>
    </footer>
  );
}
