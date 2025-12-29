import React, { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, Calendar, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

export default function AdminContacts() {
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [replyNotes, setReplyNotes] = useState("");
  const [newStatus, setNewStatus] = useState<"new" | "read" | "replied">("read");
  const [filterStatus, setFilterStatus] = useState<"all" | "new" | "read" | "replied">("all");

  const { data: allContacts, isLoading, refetch } = trpc.contacts.getAll.useQuery();
  const updateStatusMutation = trpc.contacts.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado com sucesso");
      refetch();
      setIsModalOpen(false);
      setReplyNotes("");
      setNewStatus("read");
    },
    onError: (error) => {
      toast.error("Erro ao atualizar status");
    },
  });

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "new":
        return "Novo";
      case "read":
        return "Lido";
      case "replied":
        return "Respondido";
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-red-100 text-red-800";
      case "read":
        return "bg-yellow-100 text-yellow-800";
      case "replied":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredContacts = filterStatus === "all" 
    ? allContacts 
    : allContacts?.filter(c => c.status === filterStatus);

  const handleOpenModal = (contact: any) => {
    setSelectedContact(contact);
    setNewStatus(contact.status);
    setReplyNotes(contact.notes || "");
    setIsModalOpen(true);
  };

  const handleUpdateStatus = () => {
    if (!selectedContact) return;
    updateStatusMutation.mutate({
      id: selectedContact.id,
      status: newStatus,
      notes: replyNotes || undefined,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando contatos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gerenciamento de Contatos</h1>
        <p className="text-muted-foreground mt-2">
          Visualize e responda aos formulários de contato enviados por pais e responsáveis
        </p>
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        <Button
          variant={filterStatus === "all" ? "default" : "outline"}
          onClick={() => setFilterStatus("all")}
        >
          Todos ({allContacts?.length || 0})
        </Button>
        <Button
          variant={filterStatus === "new" ? "default" : "outline"}
          onClick={() => setFilterStatus("new")}
        >
          Novos ({allContacts?.filter(c => c.status === "new").length || 0})
        </Button>
        <Button
          variant={filterStatus === "read" ? "default" : "outline"}
          onClick={() => setFilterStatus("read")}
        >
          Lidos ({allContacts?.filter(c => c.status === "read").length || 0})
        </Button>
        <Button
          variant={filterStatus === "replied" ? "default" : "outline"}
          onClick={() => setFilterStatus("replied")}
        >
          Respondidos ({allContacts?.filter(c => c.status === "replied").length || 0})
        </Button>
      </div>

      {/* Lista de Contatos */}
      <div className="space-y-4">
        {filteredContacts && filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <Card key={contact.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{contact.name}</CardTitle>
                      <Badge className={getStatusColor(contact.status)}>
                        {getStatusLabel(contact.status)}
                      </Badge>
                    </div>
                    <CardDescription className="mt-1">{contact.subject}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {contact.email}
                  </div>
                  {contact.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {format(new Date(contact.submittedAt), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                  </div>
                </div>

                <div className="bg-muted p-3 rounded-md">
                  <p className="text-sm whitespace-pre-wrap">{contact.message}</p>
                </div>

                {contact.notes && (
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-md">
                    <p className="text-sm font-semibold text-blue-900 mb-1">Notas:</p>
                    <p className="text-sm text-blue-800 whitespace-pre-wrap">{contact.notes}</p>
                  </div>
                )}

                <Button
                  onClick={() => handleOpenModal(contact)}
                  className="w-full"
                >
                  Visualizar e Responder
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Nenhum contato encontrado</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modal de Resposta */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Gerenciar Contato</DialogTitle>
            <DialogDescription>
              Visualize a mensagem e atualize o status do contato
            </DialogDescription>
          </DialogHeader>

          {selectedContact && (
            <div className="space-y-4">
              {/* Informações do Contato */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Nome</p>
                  <p className="text-sm">{selectedContact.name}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Email</p>
                  <p className="text-sm">{selectedContact.email}</p>
                </div>
                {selectedContact.phone && (
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground">Telefone</p>
                    <p className="text-sm">{selectedContact.phone}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Data</p>
                  <p className="text-sm">
                    {format(new Date(selectedContact.submittedAt), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                  </p>
                </div>
              </div>

              {/* Assunto */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground">Assunto</p>
                <p className="text-sm">{selectedContact.subject}</p>
              </div>

              {/* Mensagem */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">Mensagem</p>
                <div className="bg-muted p-3 rounded-md">
                  <p className="text-sm whitespace-pre-wrap">{selectedContact.message}</p>
                </div>
              </div>

              {/* Status */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">Status</p>
                <Select value={newStatus} onValueChange={(value: any) => setNewStatus(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Novo</SelectItem>
                    <SelectItem value="read">Lido</SelectItem>
                    <SelectItem value="replied">Respondido</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Notas/Resposta */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground mb-2">
                  Notas / Resposta
                </p>
                <Textarea
                  placeholder="Adicione notas sobre este contato ou a resposta que foi enviada..."
                  value={replyNotes}
                  onChange={(e) => setReplyNotes(e.target.value)}
                  className="min-h-32"
                />
              </div>

              {/* Botões */}
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleUpdateStatus}
                  disabled={updateStatusMutation.isPending}
                >
                  {updateStatusMutation.isPending ? "Salvando..." : "Salvar Alterações"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
