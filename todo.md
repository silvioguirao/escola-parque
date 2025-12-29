# TODO - Escola do Parque

## Infraestrutura e Configuração
- [x] Definir schema do banco de dados (usuários, matrículas, notícias, cursos, galeria, contatos)
- [x] Configurar sistema de upload de imagens para S3
- [x] Implementar helpers de banco de dados em server/db.ts
- [x] Criar routers tRPC para todas as funcionalidades

## Autenticação e Controle de Acesso
- [x] Sistema de autenticação com roles (admin/usuário)
- [x] Proteção de rotas administrativas
- [x] Middleware de verificação de permissões

## Página Inicial Pública
- [x] Header com logo e navegação
- [x] Hero section com banner de matrículas
- [x] Carrossel de unidades/campanhas
- [x] Seção "Escolha a Escola do Parque" com cards de diferenciais
- [x] Vídeo institucional
- [x] Seção de certificações (Oxford Test)
- [x] Seção de espaços criativos
- [x] Área de parceiros
- [x] Footer completo com links e informações
- [x] Design responsivo e elegante

## Painel Administrativo
- [x] Layout de dashboard com sidebar
- [x] Dashboard principal com estatísticas
- [x] Gestão de conteúdo da página inicial
- [x] Gestão de banners e carrosséis
- [x] Gestão de diferenciais da escola
- [x] Gestão de parceiros
- [x] Gestão de vídeos institucionais

## Sistema de Matrículas
- [x] CRUD de alunos
- [x] Formulário de matrícula
- [x] Listagem de matrículas pendentes
- [x] Aprovação/rejeição de matrículas
- [x] Visualização de dados do aluno

## Sistema de Notícias e Comunicados
- [x] CRUD de notícias
- [x] Editor de conteúdo rico
- [x] Upload de imagens para notícias
- [x] Página pública de listagem de notícias
- [x] Página de detalhes da notícia
- [x] Categorização de notícias

## Sistema de Cursos
- [x] CRUD de cursos
- [x] Informações de grade curricular
- [x] Descrição detalhada dos cursos
- [x] Página pública de cursos
- [x] Filtros por nível/modalidade

## Galeria de Fotos
- [x] CRUD de álbuns de fotos
- [x] Upload múltiplo de imagens
- [x] Organização por eventos
- [x] Página pública de galeria
- [x] Lightbox para visualização

## Sistema de Contato
- [x] Formulário de contato público
- [x] Armazenamento de mensagens
- [x] Painel admin para visualizar contatos
- [x] Sistema de resposta/status
- [x] Notificações para admin

## Testes e Qualidade
- [x] Testes unitários para procedures críticos
- [x] Validação de formulários
- [x] Tratamento de erros
- [x] Estados de loading

## Finalização
- [x] Revisão geral de design
- [x] Otimização de performance
- [x] Verificação de responsividade
- [x] Criar checkpoint final


## Integração TipTap Editor
- [x] Instalar dependências do TipTap e extensões
- [x] Criar componente RichTextEditor reutilizável
- [x] Implementar página admin de criação de notícias
- [x] Implementar página admin de edição de notícias
- [x] Implementar página admin de listagem de notícias
- [x] Adicionar editor em gestão de cursos
- [x] Adicionar renderização de HTML nas páginas públicas
- [x] Criar página de detalhes de notícia
- [x] Testar criação e edição de conteúdo
- [x] Criar checkpoint com TipTap integrado


## Upload de Imagens para S3
- [x] Criar procedure tRPC para upload de imagens
- [x] Implementar componente de upload com preview
- [x] Integrar upload no RichTextEditor
- [x] Testar upload e renderização
- [x] Criar checkpoint com upload integrado


## Correção de Bugs
- [x] Corrigir erro de busca de notícia por slug (retorna HTML em vez de JSON)


## Gerenciamento de Contatos Admin
- [x] Adicionar procedures tRPC para contatos (getAll, update status, add reply)
- [x] Criar página admin de gerenciamento de contatos
- [x] Implementar modal de resposta e atualização de status
- [x] Testar funcionalidades
- [x] Criar checkpoint com gerenciamento de contatos


## Agendamento de Notícias
- [x] Adicionar campo publishedAt no schema de notícias
- [x] Criar procedure para agendar publicação de notícias
- [x] Implementar job para publicar notícias agendadas
- [x] Adicionar campo de data/hora no editor de notícias
- [x] Testar agendamento de notícias

## Integração WhatsApp
- [x] Configurar credenciais da API WhatsApp
- [x] Criar procedure para enviar mensagens WhatsApp
- [x] Implementar envio de confirmação de matrícula via WhatsApp
- [x] Implementar envio de resposta a contatos via WhatsApp
- [x] Testar integração WhatsApp


## Portal de Pais
- [x] Estender schema com tabelas de pais, progresso e comunicados personalizados
- [x] Implementar autenticação multi-provider (Google, Apple, Microsoft)
- [x] Criar páginas do portal (dashboard, progresso, comunicados)
- [x] Implementar procedures tRPC para dados do portal
- [x] Testar funcionalidades do portal


## Boletim Digital em PDF
- [x] Implementar geração de boletim em PDF com dados de progresso
- [x] Criar página admin para gerar boletins
- [x] Implementar envio de boletim por email
- [x] Testar geração e envio de boletins

## Deploy no GitHub
- [ ] Configurar repositório Git local
- [ ] Adicionar remote do GitHub
- [ ] Fazer push do projeto para GitHub
