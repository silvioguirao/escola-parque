import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return ctx;
}

describe("content management procedures", () => {
  it("should get all hero banners", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.heroBanners.getAll();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get active hero banners", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.heroBanners.getActive();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get all differentials", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.differentials.getAll();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get active differentials", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.differentials.getActive();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get all partners", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.partners.getAll();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get active partners", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.partners.getActive();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get all videos", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.videos.getAll();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get active videos", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.videos.getActive();
    expect(Array.isArray(result)).toBe(true);
  });
});
