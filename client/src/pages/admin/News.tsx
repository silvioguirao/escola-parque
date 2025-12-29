import { useAuth } from "@/_core/hooks/useAuth";
import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Edit, Plus, Trash2, Eye, EyeOff, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminNews() {
  const { user } = useAuth();
  const utils = trpc.useUtils();
  const { data: news, isLoading } = trpc.news.getAll.useQuery();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "general" as "general" | "announcement" | "event" | "achievement",
    coverImageUrl: "",
    published: false,
    publishedAt: "",
  });

  const createNews = trpc.news.create.useMutation({
    onSuccess: () => {
      toast.success("Notícia criada com sucesso!");
      utils.news.getAll.invalidate();
      utils.news.getPublished.invalidate();
      setIsCreateOpen(false);
      resetForm();
    },
    onError: () => {
      toast.error("Erro ao criar notícia");
    },
  });

  const updateNews = trpc.news.update.useMutation({
    onSuccess: () => {
      toast.success("Notícia atualizada com sucesso!");
      utils.news.getAll.invalidate();
      utils.news.getPublished.invalidate();
      setEditingNews(null);
      resetForm();
    },
    onError: () => {
      toast.error("Erro ao atualizar notícia");
    },
  });

  const deleteNews = trpc.news.delete.useMutation({
    onSuccess: () => {
      toast.success("Notícia excluída com sucesso!");
      utils.news.getAll.invalidate();
      utils.news.getPublished.invalidate();
    },
    onError: () => {
      toast.error("Erro ao excluir notícia");
    },
  });

  const togglePublish = trpc.news.togglePublish.useMutation({
    onSuccess: () => {
      toast.success("Status de publicação atualizado!");
      utils.news.getAll.invalidate();
      utils.news.getPublished.invalidate();
    },
    onError: () => {
      toast.error("Erro ao atualizar status");
    },
  });

  const resetForm = () => {
    setFormData({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "general",
      coverImageUrl: "",
      published: false,
      publishedAt: "",
    });
  };

  const handleEdit = (item: any) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt || "",
      content: item.content,
      category: item.category,
      coverImageUrl: item.coverImageUrl || "",
      published: item.published,
      publishedAt: item.publishedAt ? new Date(item.publishedAt).toISOString().slice(0, 16) : "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.slug || !formData.content) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }

    const publishedAt = formData.publishedAt ? new Date(formData.publishedAt) : undefined;

    if (editingNews) {
      updateNews.mutate({
        id: editingNews.id,
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt || undefined,
        content: formData.content,
        category: formData.category,
        coverImageUrl: formData.coverImageUrl || undefined,
        published: formData.published,
        publishedAt,
      });
    } else {
      createNews.mutate({
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt || undefined,
        content: formData.content,
        category: formData.category,
        coverImageUrl: formData.coverImageUrl || undefined,
        published: formData.published,
        publishedAt,
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta notícia?")) {
      deleteNews.mutate({ id });
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "announcement":
        return "Comunicado";
      case "event":
        return "Evento";
      case "achievement":
        return "Conquista";
      default:
        return "Geral";
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Acesso negado. Apenas administradores.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Notícias</h1>
          <p className="text-muted-foreground">Crie, edite e agende notícias e comunicados</p>
        </div>

        <Dialog
          open={isCreateOpen || !!editingNews}
          onOpenChange={(open) => {
            if (!open) {
              setIsCreateOpen(false);
              setEditingNews(null);
              resetForm();
            }
          }}
        >
          <DialogTrigger asChild>
            <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Nova Notícia
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingNews ? "Editar Notícia" : "Nova Notícia"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Título *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setFormData({
                        ...formData,
                        title,
                        slug: title
                          .toLowerCase()
                          .normalize("NFD")
                          .replace(/[\u0300-\u036f]/g, "")
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, ""),
                      });
                    }}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="slug">Slug (URL) *</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="excerpt">Resumo</Label>
                <Input
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Breve descrição da notícia"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Categoria *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: any) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger id="category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">Geral</SelectItem>
                      <SelectItem value="announcement">Comunicado</SelectItem>
                      <SelectItem value="event">Evento</SelectItem>
                      <SelectItem value="achievement">Conquista</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="coverImage">URL da Imagem de Capa</Label>
                  <Input
                    id="coverImage"
                    value={formData.coverImageUrl}
                    onChange={(e) => setFormData({ ...formData, coverImageUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="content">Conteúdo *</Label>
                <RichTextEditor
                  content={formData.content}
                  onChange={(content) => setFormData({ ...formData, content })}
                  placeholder="Escreva o conteúdo da notícia..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="published"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="published" className="cursor-pointer">
                    Publicar imediatamente
                  </Label>
                </div>

                <div>
                  <Label htmlFor="publishedAt" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Agendar publicação
                  </Label>
                  <Input
                    id="publishedAt"
                    type="datetime-local"
                    value={formData.publishedAt}
                    onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                    disabled={formData.published}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={createNews.isPending || updateNews.isPending}
                  className="flex-1"
                >
                  {editingNews ? "Atualizar" : "Criar"} Notícia
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingNews(null);
                    resetForm();
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : news && news.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Todas as Notícias ({news.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data de Publicação</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {news.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{getCategoryLabel(item.category)}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.published ? "default" : "secondary"}>
                          {item.published ? "Publicada" : "Rascunho"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {item.publishedAt
                          ? format(new Date(item.publishedAt), "dd/MM/yyyy HH:mm", { locale: ptBR })
                          : "-"}
                      </TableCell>
                      <TableCell className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => togglePublish.mutate({ id: item.id })}
                          title={item.published ? "Despublicar" : "Publicar"}
                        >
                          {item.published ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Nenhuma notícia criada ainda</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
