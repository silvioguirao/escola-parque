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

describe("contacts admin procedures", () => {
  it("should get all contacts", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contacts.getAll();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get new contacts", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contacts.getNew();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should update contact status", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    // First, get all contacts to find one to update
    const allContacts = await caller.contacts.getAll();
    
    if (allContacts && allContacts.length > 0) {
      const contactId = allContacts[0].id;
      
      // Update status
      await caller.contacts.updateStatus({
        id: contactId,
        status: "read",
        notes: "Test note",
      });

      // Verify the update
      const updated = await caller.contacts.getById({ id: contactId });
      expect(updated?.status).toBe("read");
      expect(updated?.notes).toBe("Test note");
    }
  });

  it("should get contact by id", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    // Get all contacts first
    const allContacts = await caller.contacts.getAll();
    
    if (allContacts && allContacts.length > 0) {
      const contactId = allContacts[0].id;
      const contact = await caller.contacts.getById({ id: contactId });
      
      expect(contact).not.toBeNull();
      expect(contact?.id).toBe(contactId);
    }
  });
});
