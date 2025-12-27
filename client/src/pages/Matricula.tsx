import PublicFooter from "@/components/PublicFooter";
import PublicHeader from "@/components/PublicHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { GraduationCap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Matricula() {
  const utils = trpc.useUtils();
  const createEnrollment = trpc.enrollments.create.useMutation({
    onSuccess: () => {
      toast.success("Matrícula enviada com sucesso! Entraremos em contato em breve.");
      setFormData({
        studentName: "",
        birthDate: "",
        parentName: "",
        parentEmail: "",
        parentPhone: "",
        address: "",
        level: "",
        notes: "",
      });
    },
    onError: () => {
      toast.error("Erro ao enviar matrícula. Tente novamente.");
    },
  });

  const [formData, setFormData] = useState({
    studentName: "",
    birthDate: "",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    address: "",
    level: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.studentName || !formData.birthDate || !formData.parentName || 
        !formData.parentEmail || !formData.parentPhone || !formData.level) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    createEnrollment.mutate({
      studentName: formData.studentName,
      birthDate: new Date(formData.birthDate),
      parentName: formData.parentName,
      parentEmail: formData.parentEmail,
      parentPhone: formData.parentPhone,
      address: formData.address || undefined,
      level: formData.level as any,
      notes: formData.notes || undefined,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-20">
        <div className="container text-center">
          <GraduationCap className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Matricule-se</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Faça parte da nossa comunidade educacional. Preencha o formulário abaixo e nossa equipe
            entrará em contato em breve.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <Card className="shadow-elegant-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Formulário de Matrícula</CardTitle>
              <p className="text-muted-foreground">
                Preencha as informações abaixo para iniciar o processo de matrícula
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Student Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Dados do Aluno</h3>
                  
                  <div>
                    <Label htmlFor="studentName">Nome Completo do Aluno *</Label>
                    <Input
                      id="studentName"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Nome completo"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="birthDate">Data de Nascimento *</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={formData.birthDate}
                      onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="level">Nível de Ensino *</Label>
                    <Select
                      value={formData.level}
                      onValueChange={(value) => setFormData({ ...formData, level: value })}
                    >
                      <SelectTrigger id="level">
                        <SelectValue placeholder="Selecione o nível" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="infantil">Educação Infantil</SelectItem>
                        <SelectItem value="fundamental1">Ensino Fundamental I</SelectItem>
                        <SelectItem value="fundamental2">Ensino Fundamental II</SelectItem>
                        <SelectItem value="medio">Ensino Médio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Parent Information */}
                <div className="space-y-4 pt-6 border-t border-border">
                  <h3 className="text-lg font-semibold text-foreground">Dados do Responsável</h3>
                  
                  <div>
                    <Label htmlFor="parentName">Nome Completo do Responsável *</Label>
                    <Input
                      id="parentName"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Nome completo"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="parentEmail">Email *</Label>
                      <Input
                        id="parentEmail"
                        type="email"
                        value={formData.parentEmail}
                        onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                        placeholder="email@exemplo.com"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="parentPhone">Telefone *</Label>
                      <Input
                        id="parentPhone"
                        type="tel"
                        value={formData.parentPhone}
                        onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                        placeholder="(00) 00000-0000"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Endereço Completo</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Rua, número, bairro, cidade, estado"
                    />
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-4 pt-6 border-t border-border">
                  <h3 className="text-lg font-semibold text-foreground">Informações Adicionais</h3>
                  
                  <div>
                    <Label htmlFor="notes">Observações</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Informações adicionais que gostaria de compartilhar..."
                      rows={4}
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    disabled={createEnrollment.isPending}
                  >
                    {createEnrollment.isPending ? "Enviando..." : "Enviar Matrícula"}
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground text-center">
                  * Campos obrigatórios. Seus dados estão seguros conosco.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="font-semibold mb-2">Análise Rápida</h3>
                <p className="text-sm text-muted-foreground">
                  Analisamos sua solicitação em até 48 horas úteis
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📞</span>
                </div>
                <h3 className="font-semibold mb-2">Contato Direto</h3>
                <p className="text-sm text-muted-foreground">
                  Nossa equipe entrará em contato para agendar uma visita
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✅</span>
                </div>
                <h3 className="font-semibold mb-2">Processo Simples</h3>
                <p className="text-sm text-muted-foreground">
                  Documentação e matrícula facilitadas para você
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
