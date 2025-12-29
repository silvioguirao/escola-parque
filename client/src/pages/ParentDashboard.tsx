import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LogOut, Bell, BookOpen, TrendingUp, MessageSquare } from "lucide-react";

interface Student {
  id: number;
  name: string;
  level: string;
  status: string;
}

interface Communication {
  id: number;
  title: string;
  content: string;
  type: "announcement" | "alert" | "achievement" | "event" | "report";
  priority: "low" | "normal" | "high";
  read: boolean;
  createdAt: string;
}

interface Progress {
  id: number;
  subject: string;
  grade: string;
  attendance: number;
  behavior: string;
  notes: string;
  reportedAt: string;
}

export default function ParentDashboard() {
  const [, setLocation] = useLocation();
  const [students, setStudents] = useState<Student[]>([]);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento de dados
    const mockStudents: Student[] = [
      { id: 1, name: "João Silva", level: "fundamental1", status: "active" },
      { id: 2, name: "Maria Silva", level: "infantil", status: "active" },
    ];

    const mockCommunications: Communication[] = [
      {
        id: 1,
        title: "Reunião de Pais",
        content: "Convidamos todos os pais para a reunião de pais que acontecerá no próximo mês.",
        type: "event",
        priority: "normal",
        read: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        title: "Parabéns! João foi destaque em Matemática",
        content: "João obteve excelente desempenho na prova de Matemática.",
        type: "achievement",
        priority: "normal",
        read: true,
        createdAt: new Date().toISOString(),
      },
    ];

    const mockProgress: Progress[] = [
      {
        id: 1,
        subject: "Português",
        grade: "A",
        attendance: 95,
        behavior: "excellent",
        notes: "Excelente participação em aula",
        reportedAt: new Date().toISOString(),
      },
      {
        id: 2,
        subject: "Matemática",
        grade: "B+",
        attendance: 92,
        behavior: "good",
        notes: "Bom desempenho, precisa melhorar em resolução de problemas",
        reportedAt: new Date().toISOString(),
      },
    ];

    setStudents(mockStudents);
    setCommunications(mockCommunications);
    setProgress(mockProgress);
    setSelectedStudent(mockStudents[0]?.id || null);
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    // Implementar logout
    setLocation("/");
  };

  const unreadCount = communications.filter((c) => !c.read).length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "normal":
        return "bg-blue-100 text-blue-800";
      case "low":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      announcement: "Comunicado",
      alert: "Alerta",
      achievement: "Conquista",
      event: "Evento",
      report: "Relatório",
    };
    return labels[type] || type;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">EP</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Portal de Pais</h1>
              <p className="text-sm text-gray-600">Bem-vindo ao portal da Escola do Parque</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Filhos Matriculados</p>
                  <p className="text-3xl font-bold text-gray-900">{students.length}</p>
                </div>
                <BookOpen className="w-8 h-8 text-green-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Comunicados Não Lidos</p>
                  <p className="text-3xl font-bold text-gray-900">{unreadCount}</p>
                </div>
                <Bell className="w-8 h-8 text-blue-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Desempenho Médio</p>
                  <p className="text-3xl font-bold text-gray-900">A-</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="communications" className="space-y-4">
          <TabsList>
            <TabsTrigger value="communications">Comunicados</TabsTrigger>
            <TabsTrigger value="progress">Progresso</TabsTrigger>
            <TabsTrigger value="students">Meus Filhos</TabsTrigger>
          </TabsList>

          {/* Comunicados Tab */}
          <TabsContent value="communications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Comunicados Recentes</CardTitle>
                <CardDescription>Últimas mensagens da escola</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {communications.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Nenhum comunicado no momento</p>
                ) : (
                  communications.map((comm) => (
                    <div
                      key={comm.id}
                      className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{comm.title}</h3>
                        <div className="flex gap-2">
                          <Badge variant="outline">{getTypeLabel(comm.type)}</Badge>
                          <Badge className={getPriorityColor(comm.priority)}>
                            {comm.priority === "high" ? "Urgente" : comm.priority === "normal" ? "Normal" : "Baixa"}
                          </Badge>
                          {!comm.read && <Badge className="bg-blue-600">Novo</Badge>}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{comm.content}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(comm.createdAt).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progresso Tab */}
          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Progresso Acadêmico</CardTitle>
                <CardDescription>Desempenho por disciplina</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {progress.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Nenhum relatório disponível</p>
                ) : (
                  progress.map((p) => (
                    <div key={p.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">{p.subject}</h3>
                        <Badge className="bg-green-100 text-green-800 text-lg px-3 py-1">{p.grade}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Frequência</p>
                          <p className="font-semibold text-gray-900">{p.attendance}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Comportamento</p>
                          <p className="font-semibold text-gray-900 capitalize">{p.behavior}</p>
                        </div>
                      </div>
                      {p.notes && <p className="text-sm text-gray-600 mt-3 italic">"{p.notes}"</p>}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Meus Filhos Tab */}
          <TabsContent value="students" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Meus Filhos</CardTitle>
                <CardDescription>Alunos matriculados</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {students.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Nenhum filho matriculado</p>
                ) : (
                  students.map((student) => (
                    <div
                      key={student.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                        selectedStudent === student.id
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedStudent(student.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{student.name}</h3>
                          <p className="text-sm text-gray-600 capitalize">
                            {student.level === "infantil"
                              ? "Educação Infantil"
                              : student.level === "fundamental1"
                              ? "Fundamental 1"
                              : "Fundamental 2"}
                          </p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
