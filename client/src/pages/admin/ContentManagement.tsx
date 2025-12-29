import React, { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function AdminContentManagement() {
  const [activeTab, setActiveTab] = useState("banners");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  // Banners
  const { data: banners, refetch: refetchBanners } = trpc.heroBanners.getAll.useQuery();
  const createBannerMutation = trpc.heroBanners.create.useMutation({
    onSuccess: () => {
      toast.success("Banner criado com sucesso");
      refetchBanners();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const updateBannerMutation = trpc.heroBanners.update.useMutation({
    onSuccess: () => {
      toast.success("Banner atualizado com sucesso");
      refetchBanners();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const deleteBannerMutation = trpc.heroBanners.delete.useMutation({
    onSuccess: () => {
      toast.success("Banner deletado com sucesso");
      refetchBanners();
    },
  });

  // Diferenciais
  const { data: differentials, refetch: refetchDifferentials } = trpc.differentials.getAll.useQuery();
  const createDifferentialMutation = trpc.differentials.create.useMutation({
    onSuccess: () => {
      toast.success("Diferencial criado com sucesso");
      refetchDifferentials();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const updateDifferentialMutation = trpc.differentials.update.useMutation({
    onSuccess: () => {
      toast.success("Diferencial atualizado com sucesso");
      refetchDifferentials();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const deleteDifferentialMutation = trpc.differentials.delete.useMutation({
    onSuccess: () => {
      toast.success("Diferencial deletado com sucesso");
      refetchDifferentials();
    },
  });

  // Parceiros
  const { data: partners, refetch: refetchPartners } = trpc.partners.getAll.useQuery();
  const createPartnerMutation = trpc.partners.create.useMutation({
    onSuccess: () => {
      toast.success("Parceiro criado com sucesso");
      refetchPartners();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const updatePartnerMutation = trpc.partners.update.useMutation({
    onSuccess: () => {
      toast.success("Parceiro atualizado com sucesso");
      refetchPartners();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const deletePartnerMutation = trpc.partners.delete.useMutation({
    onSuccess: () => {
      toast.success("Parceiro deletado com sucesso");
      refetchPartners();
    },
  });

  // Vídeos
  const { data: videos, refetch: refetchVideos } = trpc.videos.getAll.useQuery();
  const createVideoMutation = trpc.videos.create.useMutation({
    onSuccess: () => {
      toast.success("Vídeo criado com sucesso");
      refetchVideos();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const updateVideoMutation = trpc.videos.update.useMutation({
    onSuccess: () => {
      toast.success("Vídeo atualizado com sucesso");
      refetchVideos();
      setIsModalOpen(false);
      setFormData({});
    },
  });

  const deleteVideoMutation = trpc.videos.delete.useMutation({
    onSuccess: () => {
      toast.success("Vídeo deletado com sucesso");
      refetchVideos();
    },
  });

  const handleOpenModal = (item?: any) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({});
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (activeTab === "banners") {
      if (editingItem) {
        updateBannerMutation.mutate({ id: editingItem.id, ...formData });
      } else {
        createBannerMutation.mutate(formData);
      }
    } else if (activeTab === "differentials") {
      if (editingItem) {
        updateDifferentialMutation.mutate({ id: editingItem.id, ...formData });
      } else {
        createDifferentialMutation.mutate(formData);
      }
    } else if (activeTab === "partners") {
      if (editingItem) {
        updatePartnerMutation.mutate({ id: editingItem.id, ...formData });
      } else {
        createPartnerMutation.mutate(formData);
      }
    } else if (activeTab === "videos") {
      if (editingItem) {
        updateVideoMutation.mutate({ id: editingItem.id, ...formData });
      } else {
        createVideoMutation.mutate(formData);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gerenciamento de Conteúdo</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie banners, diferenciais, parceiros e vídeos da página inicial
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="banners">Banners</TabsTrigger>
          <TabsTrigger value="differentials">Diferenciais</TabsTrigger>
          <TabsTrigger value="partners">Parceiros</TabsTrigger>
          <TabsTrigger value="videos">Vídeos</TabsTrigger>
        </TabsList>

        {/* Banners */}
        <TabsContent value="banners" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Banners da Página Inicial</h2>
            <Button onClick={() => handleOpenModal()}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Banner
            </Button>
          </div>
          <div className="grid gap-4">
            {banners?.map((banner) => (
              <Card key={banner.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{banner.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{banner.subtitle}</p>
                      <div className="flex gap-2 mt-3">
                        <Badge variant={banner.active ? "default" : "secondary"}>
                          {banner.active ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(banner)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteBannerMutation.mutate({ id: banner.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Diferenciais */}
        <TabsContent value="differentials" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Diferenciais da Escola</h2>
            <Button onClick={() => handleOpenModal()}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Diferencial
            </Button>
          </div>
          <div className="grid gap-4">
            {differentials?.map((diff) => (
              <Card key={diff.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{diff.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{diff.description}</p>
                      <div className="flex gap-2 mt-3">
                        <Badge variant={diff.active ? "default" : "secondary"}>
                          {diff.active ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(diff)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteDifferentialMutation.mutate({ id: diff.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Parceiros */}
        <TabsContent value="partners" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Parceiros</h2>
            <Button onClick={() => handleOpenModal()}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Parceiro
            </Button>
          </div>
          <div className="grid gap-4">
            {partners?.map((partner) => (
              <Card key={partner.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{partner.name}</h3>
                      <div className="flex gap-2 mt-3">
                        <Badge variant={partner.active ? "default" : "secondary"}>
                          {partner.active ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(partner)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deletePartnerMutation.mutate({ id: partner.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Vídeos */}
        <TabsContent value="videos" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Vídeos Institucionais</h2>
            <Button onClick={() => handleOpenModal()}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Vídeo
            </Button>
          </div>
          <div className="grid gap-4">
            {videos?.map((video) => (
              <Card key={video.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{video.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{video.videoUrl}</p>
                      <div className="flex gap-2 mt-3">
                        <Badge variant={video.active ? "default" : "secondary"}>
                          {video.active ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(video)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteVideoMutation.mutate({ id: video.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Modal de Edição */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Editar" : "Criar"} {activeTab === "banners" ? "Banner" : activeTab === "differentials" ? "Diferencial" : activeTab === "partners" ? "Parceiro" : "Vídeo"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {activeTab === "banners" && (
              <>
                <div>
                  <label className="text-sm font-semibold">Título</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Título do banner"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">Subtítulo</label>
                  <Input
                    value={formData.subtitle || ""}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    placeholder="Subtítulo do banner"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">URL da Imagem</label>
                  <Input
                    value={formData.imageUrl || ""}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="URL da imagem"
                  />
                </div>
              </>
            )}

            {activeTab === "differentials" && (
              <>
                <div>
                  <label className="text-sm font-semibold">Título</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Título do diferencial"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">Descrição</label>
                  <Textarea
                    value={formData.description || ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Descrição do diferencial"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">Ícone (Lucide)</label>
                  <Input
                    value={formData.icon || ""}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Nome do ícone (ex: Heart, Star, etc)"
                  />
                </div>
              </>
            )}

            {activeTab === "partners" && (
              <>
                <div>
                  <label className="text-sm font-semibold">Nome</label>
                  <Input
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nome do parceiro"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">URL do Logo</label>
                  <Input
                    value={formData.logoUrl || ""}
                    onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                    placeholder="URL do logo"
                  />
                </div>
              </>
            )}

            {activeTab === "videos" && (
              <>
                <div>
                  <label className="text-sm font-semibold">Título</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Título do vídeo"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold">URL do Vídeo</label>
                  <Input
                    value={formData.videoUrl || ""}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    placeholder="URL do vídeo (YouTube, Vimeo, etc)"
                  />
                </div>
              </>
            )}

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>
                {editingItem ? "Atualizar" : "Criar"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
