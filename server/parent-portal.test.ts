import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): { ctx: TrpcContext } {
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
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("Parent Portal", () => {
  it("should allow creating parent communications", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.parents.createCommunication({
      enrollmentId: 1,
      title: "Test Communication",
      content: "This is a test communication",
      type: "announcement",
      priority: "normal",
    });

    expect(result).toEqual({ success: true });
  });

  it("should allow adding student progress", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.parents.addProgress({
      enrollmentId: 1,
      subject: "Mathematics",
      grade: "A",
      attendance: 95,
      behavior: "excellent",
      notes: "Great performance",
      reportedAt: new Date(),
    });

    expect(result).toEqual({ success: true });
  });

  it("should allow marking communications as read", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.parents.markCommunicationAsRead({
      communicationId: 1,
    });

    expect(result).toEqual({ success: true });
  });
});
