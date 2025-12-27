import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BookOpen, 
  Calendar, 
  Image, 
  Mail, 
  Newspaper, 
  Users, 
  GraduationCap,
  TrendingUp
} from "lucide-react";

export default function AdminDashboard() {
  const { data: enrollments } = trpc.enrollments.getPending.useQuery();
  const { data: contacts } = trpc.contacts.getNew.useQuery();
  const { data: allNews } = trpc.news.getAll.useQuery();
  const { data: allCourses } = trpc.courses.getAll.useQuery();
  const { data: allAlbums } = trpc.albums.getAll.useQuery();

  const stats = [
    {
      title: "Matrículas Pendentes",
      value: enrollments?.length || 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Contatos Novos",
      value: contacts?.length || 0,
      icon: Mail,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Notícias Publicadas",
      value: allNews?.filter(n => n.published).length || 0,
      icon: Newspaper,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Cursos Ativos",
      value: allCourses?.filter(c => c.active).length || 0,
      icon: BookOpen,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Álbuns de Fotos",
      value: allAlbums?.length || 0,
      icon: Image,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
    },
    {
      title: "Total de Notícias",
      value: allNews?.length || 0,
      icon: Calendar,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral do sistema de gerenciamento da Escola do Parque
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Enrollments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Matrículas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {enrollments && enrollments.length > 0 ? (
              <div className="space-y-4">
                {enrollments.slice(0, 5).map((enrollment) => (
                  <div key={enrollment.id} className="flex items-start justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-foreground">{enrollment.studentName}</p>
                      <p className="text-sm text-muted-foreground">{enrollment.parentEmail}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      enrollment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      enrollment.status === 'approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {enrollment.status === 'pending' ? 'Pendente' :
                       enrollment.status === 'approved' ? 'Aprovado' : 'Rejeitado'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Nenhuma matrícula pendente
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              Contatos Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {contacts && contacts.length > 0 ? (
              <div className="space-y-4">
                {contacts.slice(0, 5).map((contact) => (
                  <div key={contact.id} className="flex items-start justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-foreground">{contact.name}</p>
                      <p className="text-sm text-muted-foreground">{contact.subject}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      contact.status === 'new' ? 'bg-blue-100 text-blue-800' :
                      contact.status === 'read' ? 'bg-gray-100 text-gray-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {contact.status === 'new' ? 'Novo' :
                       contact.status === 'read' ? 'Lido' : 'Respondido'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Nenhum contato novo
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Ações Rápidas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/admin/news/new"
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Newspaper className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium text-foreground">Nova Notícia</p>
            </a>
            <a
              href="/admin/courses/new"
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium text-foreground">Novo Curso</p>
            </a>
            <a
              href="/admin/gallery/new"
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Image className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium text-foreground">Novo Álbum</p>
            </a>
            <a
              href="/admin/enrollments"
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium text-foreground">Ver Matrículas</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
