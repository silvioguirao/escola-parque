import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Download, Mail, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Student {
  id: number;
  name: string;
  level: string;
  email: string;
}

interface ReportData {
  studentId: number;
  studentName: string;
  studentLevel: string;
  progress: Array<{
    subject: string;
    grade: string;
    attendance: number;
    behavior: string;
    notes?: string;
  }>;
}

export default function AdminReports() {
  const [students] = useState<Student[]>([
    { id: 1, name: "João Silva", level: "Fundamental 1", email: "joao@example.com" },
    { id: 2, name: "Maria Santos", level: "Infantil", email: "maria@example.com" },
    { id: 3, name: "Pedro Oliveira", level: "Fundamental 2", email: "pedro@example.com" },
  ]);

  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [parentEmail, setParentEmail] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedReports, setGeneratedReports] = useState<ReportData[]>([]);

  const handleGenerateReport = async () => {
    if (!selectedStudent || !parentEmail) {
      toast.error("Selecione um aluno e insira o email do responsável");
      return;
    }

    setIsLoading(true);
    try {
      const student = students.find((s) => s.id === parseInt(selectedStudent));
      if (!student) {
        toast.error("Aluno não encontrado");
        return;
      }

      // Simular geração de boletim
      const mockReport: ReportData = {
        studentId: student.id,
        studentName: student.name,
        studentLevel: student.level,
        progress: [
          {
            subject: "Português",
            grade: "A",
            attendance: 95,
            behavior: "excellent",
            notes: "Excelente participação em aula",
          },
          {
            subject: "Matemática",
            grade: "B+",
            attendance: 92,
            behavior: "good",
            notes: "Bom desempenho, precisa melhorar em resolução de problemas",
          },
          {
            subject: "Ciências",
            grade: "A-",
            attendance: 98,
            behavior: "excellent",
            notes: "Muito dedicado aos experimentos",
          },
          {
            subject: "História",
            grade: "B",
            attendance: 90,
            behavior: "good",
            notes: "Participação regular",
          },
          {
            subject: "Educação Física",
            grade: "A",
            attendance: 100,
            behavior: "excellent",
            notes: "Ótimo desempenho e liderança",
          },
        ],
      };

      setGeneratedReports([...generatedReports, mockReport]);
      toast.success(`Boletim gerado para ${student.name}`);

      // Reset form
      setSelectedStudent("");
      setParentEmail("");
    } catch (error) {
      toast.error("Erro ao gerar boletim");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = (report: ReportData) => {
    // Simular download de PDF
    const content = generateReportText(report);
    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content));
    element.setAttribute("download", `boletim_${report.studentName.replace(/\s+/g, "_")}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Boletim baixado com sucesso");
  };

  const handleSendEmail = async (report: ReportData, email: string) => {
    setIsLoading(true);
    try {
      // Simular envio de email
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success(`Boletim enviado para ${email}`);
    } catch (error) {
      toast.error("Erro ao enviar boletim");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Boletins Digitais</h1>
        <p className="text-gray-600 mt-2">Gere e envie boletins de desempenho para os pais</p>
      </div>

      {/* Generation Form */}
      <Card>
        <CardHeader>
          <CardTitle>Gerar Novo Boletim</CardTitle>
          <CardDescription>Selecione um aluno e insira o email do responsável</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="student">Selecione o Aluno</Label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger id="student">
                  <SelectValue placeholder="Escolha um aluno..." />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id.toString()}>
                      {student.name} ({student.level})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email do Responsável</Label>
              <Input
                id="email"
                type="email"
                placeholder="responsavel@example.com"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
              />
            </div>
          </div>

          <Button
            onClick={handleGenerateReport}
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" />
                Gerar Boletim
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Reports */}
      {generatedReports.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Boletins Gerados</CardTitle>
            <CardDescription>{generatedReports.length} boletim(ns) disponível(is)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {generatedReports.map((report, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{report.studentName}</h3>
                    <p className="text-sm text-gray-600">{report.studentLevel}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Pronto</Badge>
                </div>

                {/* Performance Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-sm">
                  <div>
                    <p className="text-gray-600">Disciplinas</p>
                    <p className="font-semibold text-gray-900">{report.progress.length}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Média</p>
                    <p className="font-semibold text-gray-900">A-</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Frequência</p>
                    <p className="font-semibold text-gray-900">95%</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Data</p>
                    <p className="font-semibold text-gray-900">{new Date().toLocaleDateString("pt-BR")}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadReport(report)}
                    disabled={isLoading}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Baixar PDF
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleSendEmail(report, parentEmail)}
                    disabled={isLoading}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar por Email
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Info Box */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <p className="text-sm text-blue-900">
            <strong>Dica:</strong> Os boletins são gerados automaticamente com base no progresso registrado de cada aluno.
            Você pode baixar em PDF ou enviar diretamente por email para os responsáveis.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function generateReportText(report: ReportData): string {
  const lines: string[] = [];

  lines.push("=".repeat(60));
  lines.push("ESCOLA DO PARQUE");
  lines.push("BOLETIM ESCOLAR DIGITAL");
  lines.push("=".repeat(60));
  lines.push("");

  lines.push(`Aluno(a): ${report.studentName}`);
  lines.push(`Nível: ${report.studentLevel}`);
  lines.push(`Data: ${new Date().toLocaleDateString("pt-BR")}`);
  lines.push("");

  lines.push("DESEMPENHO POR DISCIPLINA");
  lines.push("-".repeat(60));
  lines.push(
    `${"Disciplina".padEnd(20)} | ${"Nota".padEnd(8)} | ${"Freq.".padEnd(8)} | Comportamento`
  );
  lines.push("-".repeat(60));

  report.progress.forEach((item) => {
    lines.push(
      `${item.subject.padEnd(20)} | ${item.grade.padEnd(8)} | ${String(item.attendance).padEnd(8)}% | ${item.behavior}`
    );
  });

  lines.push("");
  lines.push("RESUMO DO DESEMPENHO");
  lines.push("-".repeat(60));
  lines.push("Média Geral: A-");
  lines.push("Frequência Média: 95%");
  lines.push("");
  lines.push("OBSERVAÇÕES");
  lines.push("-".repeat(60));
  report.progress.forEach((item) => {
    if (item.notes) {
      lines.push(`${item.subject}: ${item.notes}`);
    }
  });

  lines.push("");
  lines.push("Este boletim foi gerado digitalmente e é válido como documento oficial.");

  return lines.join("\n");
}
