import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageIcon, Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

interface ImageUploadDialogProps {
  onImageSelect: (url: string) => void;
  trigger?: React.ReactNode;
}

export default function ImageUploadDialog({
  onImageSelect,
  trigger,
}: ImageUploadDialogProps) {
  const [open, setOpen] = useState(false);
  const [externalUrl, setExternalUrl] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadImage = trpc.images.uploadForEditor.useMutation({
    onSuccess: (data) => {
      toast.success("Imagem enviada com sucesso!");
      onImageSelect(data.url);
      resetForm();
      setOpen(false);
    },
    onError: (error) => {
      toast.error("Erro ao fazer upload da imagem");
      console.error(error);
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Por favor, selecione um arquivo de imagem");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("A imagem deve ter menos de 5MB");
      return;
    }

    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Selecione uma imagem para fazer upload");
      return;
    }

    const buffer = await selectedFile.arrayBuffer();
    uploadImage.mutate({
      file: new Uint8Array(buffer) as any,
      filename: selectedFile.name,
      mimeType: selectedFile.type,
    });
  };

  const handleExternalUrl = () => {
    if (!externalUrl.trim()) {
      toast.error("Digite uma URL válida");
      return;
    }

    // Basic URL validation
    try {
      new URL(externalUrl);
      onImageSelect(externalUrl);
      resetForm();
      setOpen(false);
    } catch {
      toast.error("URL inválida");
    }
  };

  const resetForm = () => {
    setExternalUrl("");
    setPreview(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button type="button" variant="ghost" size="sm">
            <ImageIcon className="h-4 w-4" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Adicionar Imagem</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="url">URL</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              {preview ? (
                <div className="space-y-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Trocar Imagem
                  </Button>
                </div>
              ) : (
                <div
                  className="cursor-pointer space-y-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="text-sm font-medium">Clique para selecionar</p>
                  <p className="text-xs text-muted-foreground">
                    ou arraste uma imagem aqui
                  </p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            <div className="text-xs text-muted-foreground">
              Máximo 5MB. Formatos: JPG, PNG, GIF, WebP
            </div>

            <Button
              onClick={handleUpload}
              disabled={!selectedFile || uploadImage.isPending}
              className="w-full"
            >
              {uploadImage.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar Imagem"
              )}
            </Button>
          </TabsContent>

          {/* URL Tab */}
          <TabsContent value="url" className="space-y-4">
            <div>
              <Label htmlFor="imageUrl">URL da Imagem</Label>
              <Input
                id="imageUrl"
                type="url"
                placeholder="https://exemplo.com/imagem.jpg"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
              />
            </div>

            {externalUrl && (
              <div className="border border-border rounded-lg p-3">
                <img
                  src={externalUrl}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded"
                  onError={() => toast.error("Não foi possível carregar a imagem")}
                />
              </div>
            )}

            <Button onClick={handleExternalUrl} className="w-full">
              Usar Esta Imagem
            </Button>
          </TabsContent>
        </Tabs>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              resetForm();
              setOpen(false);
            }}
            className="flex-1"
          >
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
