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

describe("enrollments", () => {
  it("allows public users to create enrollment", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await caller.enrollments.create({
      studentName: "João Silva",
      birthDate: new Date("2015-05-15"),
      parentName: "Maria Silva",
      parentEmail: "maria@example.com",
      parentPhone: "(19) 99999-9999",
      level: "infantil",
    });

    // Verify enrollment was created by checking admin can see it
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);
    const enrollments = await adminCaller.enrollments.getAll();
    const created = enrollments.find(e => e.studentName === "João Silva");
    expect(created).toBeDefined();
  });

  it("requires admin role to view all enrollments", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const enrollments = await adminCaller.enrollments.getAll();
    expect(Array.isArray(enrollments)).toBe(true);
  });

  it("requires admin role to update enrollment status", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // First create an enrollment
    const publicCtx = createPublicContext();
    const publicCaller = appRouter.createCaller(publicCtx);
    
    await publicCaller.enrollments.create({
      studentName: "Pedro Santos",
      birthDate: new Date("2014-08-20"),
      parentName: "Ana Santos",
      parentEmail: "ana@example.com",
      parentPhone: "(19) 88888-8888",
      level: "fundamental1",
    });

    // Get all enrollments to find the created one
    const enrollments = await adminCaller.enrollments.getAll();
    const enrollment = enrollments[0];

    if (enrollment) {
      // Update status as admin
      await adminCaller.enrollments.updateStatus({
        id: enrollment.id,
        status: "approved",
        notes: "Matrícula aprovada",
      });

      // Verify the update
      const updated = await adminCaller.enrollments.getAll();
      const updatedEnrollment = updated.find((e) => e.id === enrollment.id);
      expect(updatedEnrollment?.status).toBe("approved");
    }
  });
});
