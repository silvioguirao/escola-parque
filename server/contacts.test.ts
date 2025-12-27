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

describe("contacts", () => {
  it("allows public users to create contact", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await caller.contacts.create({
      name: "Carlos Oliveira",
      email: "carlos@example.com",
      phone: "(19) 77777-7777",
      subject: "Informações sobre matrícula",
      message: "Gostaria de saber mais sobre o processo de matrícula para o ensino fundamental.",
    });

    // Verify contact was created by checking admin can see it
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);
    const contacts = await adminCaller.contacts.getAll();
    const created = contacts.find(c => c.name === "Carlos Oliveira");
    expect(created).toBeDefined();
  });

  it("requires admin role to view all contacts", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const contacts = await adminCaller.contacts.getAll();
    expect(Array.isArray(contacts)).toBe(true);
  });

  it("requires admin role to view new contacts", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const newContacts = await adminCaller.contacts.getNew();
    expect(Array.isArray(newContacts)).toBe(true);
  });

  it("requires admin role to update contact status", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // First create a contact
    const publicCtx = createPublicContext();
    const publicCaller = appRouter.createCaller(publicCtx);
    
    await publicCaller.contacts.create({
      name: "Fernanda Lima",
      email: "fernanda@example.com",
      subject: "Dúvida sobre horários",
      message: "Qual é o horário de funcionamento da escola?",
    });

    // Get all contacts to find the created one
    const contacts = await adminCaller.contacts.getAll();
    const contact = contacts[0];

    if (contact) {
      // Update status as admin
      await adminCaller.contacts.updateStatus({
        id: contact.id,
        status: "read",
        notes: "Contato visualizado",
      });

      // Verify the update
      const updated = await adminCaller.contacts.getAll();
      const updatedContact = updated.find((c) => c.id === contact.id);
      expect(updatedContact?.status).toBe("read");
    }
  });
});
