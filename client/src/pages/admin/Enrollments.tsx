import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, X, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function AdminEnrollments() {
  const utils = trpc.useUtils();
  const { data: enrollments, isLoading } = trpc.enrollments.getAll.useQuery();
  const updateStatus = trpc.enrollments.updateStatus.useMutation({
    onSuccess: () => {
      utils.enrollments.getAll.invalidate();
      utils.enrollments.getPending.invalidate();
      toast.success("Status atualizado com sucesso!");
      setSelectedEnrollment(null);
      setNotes("");
    },
    onError: () => {
      toast.error("Erro ao atualizar status");
    },
  });

  const [selectedEnrollment, setSelectedEnrollment] = useState<any>(null);
  const [notes, setNotes] = useState("");
  const [action, setAction] = useState<"approve" | "reject" | "view">("view");

  const handleAction = (enrollment: any, actionType: "approve" | "reject" | "view") => {
    setSelectedEnrollment(enrollment);
    setNotes(enrollment.notes || "");
    setAction(actionType);
  };

  const handleConfirm = () => {
    if (!selectedEnrollment) return;

    updateStatus.mutate({
      id: selectedEnrollment.id,
      status: action === "approve" ? "approved" : "rejected",
      notes: notes || undefined,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pendente</Badge>;
      case "approved":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Aprovado</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rejeitado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Gerenciar Matrículas</h1>
        <p className="text-muted-foreground">
          Visualize e gerencie todas as solicitações de matrícula
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Solicitações de Matrícula</CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments && enrollments.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Aluno</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead>Contato</TableHead>
                    <TableHead>Nível</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrollments.map((enrollment) => (
                    <TableRow key={enrollment.id}>
                      <TableCell className="font-medium">{enrollment.studentName}</TableCell>
                      <TableCell>{enrollment.parentName}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{enrollment.parentEmail}</div>
                          <div className="text-muted-foreground">{enrollment.parentPhone}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getLevelLabel(enrollment.level)}</TableCell>
                      <TableCell>
                        {format(new Date(enrollment.submittedAt), "dd/MM/yyyy", { locale: ptBR })}
                      </TableCell>
                      <TableCell>{getStatusBadge(enrollment.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleAction(enrollment, "view")}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {enrollment.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                onClick={() => handleAction(enrollment, "approve")}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleAction(enrollment, "reject")}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma matrícula encontrada</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View/Action Dialog */}
      <Dialog open={!!selectedEnrollment} onOpenChange={() => setSelectedEnrollment(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {action === "view" ? "Detalhes da Matrícula" :
               action === "approve" ? "Aprovar Matrícula" : "Rejeitar Matrícula"}
            </DialogTitle>
            <DialogDescription>
              {action === "view" ? "Informações completas da solicitação" :
               action === "approve" ? "Confirme a aprovação desta matrícula" :
               "Confirme a rejeição desta matrícula"}
            </DialogDescription>
          </DialogHeader>

          {selectedEnrollment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nome do Aluno</p>
                  <p className="text-base font-semibold">{selectedEnrollment.studentName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Data de Nascimento</p>
                  <p className="text-base">
                    {format(new Date(selectedEnrollment.birthDate), "dd/MM/yyyy", { locale: ptBR })}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Responsável</p>
                  <p className="text-base">{selectedEnrollment.parentName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nível</p>
                  <p className="text-base">{getLevelLabel(selectedEnrollment.level)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="text-base">{selectedEnrollment.parentEmail}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Telefone</p>
                  <p className="text-base">{selectedEnrollment.parentPhone}</p>
                </div>
              </div>

              {selectedEnrollment.address && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Endereço</p>
                  <p className="text-base">{selectedEnrollment.address}</p>
                </div>
              )}

              {action !== "view" && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    Observações {action === "reject" && "(obrigatório)"}
                  </label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Adicione observações sobre esta decisão..."
                    rows={4}
                  />
                </div>
              )}

              {selectedEnrollment.notes && action === "view" && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Observações</p>
                  <p className="text-base">{selectedEnrollment.notes}</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedEnrollment(null)}>
              {action === "view" ? "Fechar" : "Cancelar"}
            </Button>
            {action !== "view" && (
              <Button
                onClick={handleConfirm}
                disabled={updateStatus.isPending}
                className={action === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}
              >
                {updateStatus.isPending ? "Processando..." : action === "approve" ? "Aprovar" : "Rejeitar"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
