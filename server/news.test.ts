import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@escoladoparque.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("news", () => {
  it("allows admin to create news", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const uniqueSlug = `noticia-de-teste-${Date.now()}`;
    await adminCaller.news.create({
      title: "Notícia de Teste",
      slug: uniqueSlug,
      excerpt: "Resumo da notícia",
      content: "<p>Conteúdo da notícia com <strong>formatação</strong> rica.</p>",
      category: "general",
      published: true,
    });

    // Verify news was created
    const allNews = await adminCaller.news.getAll();
    const created = allNews.find((n) => n.slug === uniqueSlug);
    expect(created).toBeDefined();
    expect(created?.title).toBe("Notícia de Teste");
  });

  it("allows public to view published news", async () => {
    const publicCtx = createPublicContext();
    const publicCaller = appRouter.createCaller(publicCtx);

    const publishedNews = await publicCaller.news.getPublished();
    expect(Array.isArray(publishedNews)).toBe(true);
  });

  it("allows admin to toggle publish status", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // Create a news item with unique slug
    const uniqueSlug = `noticia-toggle-${Date.now()}`;
    await adminCaller.news.create({
      title: "Notícia para Toggle",
      slug: uniqueSlug,
      content: "<p>Conteúdo</p>",
      category: "announcement",
      published: false,
    });

    // Get the created news
    const allNews = await adminCaller.news.getAll();
    const newsItem = allNews.find((n) => n.slug === uniqueSlug);

    if (newsItem) {
      // Toggle publish status
      await adminCaller.news.togglePublish({ id: newsItem.id });

      // Verify status changed
      const updated = await adminCaller.news.getAll();
      const updatedNews = updated.find((n) => n.id === newsItem.id);
      expect(updatedNews?.published).toBe(true);
    }
  });

  it("allows admin to update news content", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // Create a news item with unique slug
    const uniqueSlug = `noticia-original-${Date.now()}`;
    await adminCaller.news.create({
      title: "Notícia Original",
      slug: uniqueSlug,
      content: "<p>Conteúdo original</p>",
      category: "event",
      published: false,
    });

    // Get the created news
    const allNews = await adminCaller.news.getAll();
    const newsItem = allNews.find((n) => n.slug === uniqueSlug);

    if (newsItem) {
      // Update the news
      await adminCaller.news.update({
        id: newsItem.id,
        title: "Notícia Atualizada",
        content: "<p>Conteúdo <em>atualizado</em> com editor rico</p>",
      });

      // Verify update
      const updated = await adminCaller.news.getAll();
      const updatedNews = updated.find((n) => n.id === newsItem.id);
      expect(updatedNews?.title).toBe("Notícia Atualizada");
      expect(updatedNews?.content).toContain("atualizado");
    }
  });

  it("allows public to get news by slug", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // Create a published news with unique slug
    const uniqueSlug = `noticia-publica-${Date.now()}`;
    await adminCaller.news.create({
      title: "Notícia Pública",
      slug: uniqueSlug,
      content: "<p>Conteúdo público</p>",
      category: "achievement",
      published: true,
    });

    // Get by slug as public user
    const publicCtx = createPublicContext();
    const publicCaller = appRouter.createCaller(publicCtx);
    const newsItem = await publicCaller.news.getBySlug({ slug: uniqueSlug });

    expect(newsItem).toBeDefined();
    expect(newsItem?.title).toBe("Notícia Pública");
  });
});
