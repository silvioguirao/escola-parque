import { eq, desc, and, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  heroBanners,
  InsertHeroBanner,
  differentials,
  InsertDifferential,
  news,
  InsertNews,
  courses,
  InsertCourse,
  albums,
  InsertAlbum,
  photos,
  InsertPhoto,
  enrollments,
  InsertEnrollment,
  contacts,
  InsertContact,
  partners,
  InsertPartner,
  videos,
  InsertVideo,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ==================== USER HELPERS ====================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ==================== HERO BANNER HELPERS ====================

export async function getActiveHeroBanners() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(heroBanners).where(eq(heroBanners.active, true)).orderBy(heroBanners.order);
}

export async function getAllHeroBanners() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(heroBanners).orderBy(heroBanners.order);
}

export async function createHeroBanner(data: InsertHeroBanner) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(heroBanners).values(data);
  return result;
}

export async function updateHeroBanner(id: number, data: Partial<InsertHeroBanner>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(heroBanners).set(data).where(eq(heroBanners.id, id));
}

export async function deleteHeroBanner(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(heroBanners).where(eq(heroBanners.id, id));
}

// ==================== DIFFERENTIAL HELPERS ====================

export async function getActiveDifferentials() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(differentials).where(eq(differentials.active, true)).orderBy(differentials.order);
}

export async function getAllDifferentials() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(differentials).orderBy(differentials.order);
}

export async function createDifferential(data: InsertDifferential) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(differentials).values(data);
}

export async function updateDifferential(id: number, data: Partial<InsertDifferential>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(differentials).set(data).where(eq(differentials.id, id));
}

export async function deleteDifferential(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(differentials).where(eq(differentials.id, id));
}

// ==================== NEWS HELPERS ====================

export async function getPublishedNews() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(news).where(eq(news.published, true)).orderBy(desc(news.publishedAt));
}

export async function getAllNews() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(news).orderBy(desc(news.createdAt));
}

export async function getNewsBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(news).where(eq(news.slug, slug)).limit(1);
  return result[0] || null;
}

export async function getNewsById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(news).where(eq(news.id, id)).limit(1);
  return result[0] || null;
}

export async function createNews(data: InsertNews) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(news).values(data);
}

export async function updateNews(id: number, data: Partial<InsertNews>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(news).set(data).where(eq(news.id, id));
}

export async function deleteNews(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(news).where(eq(news.id, id));
}

// ==================== COURSE HELPERS ====================

export async function getActiveCourses() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(courses).where(eq(courses.active, true)).orderBy(courses.order);
}

export async function getAllCourses() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(courses).orderBy(courses.order);
}

export async function getCourseBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
  return result[0] || null;
}

export async function createCourse(data: InsertCourse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(courses).values(data);
}

export async function updateCourse(id: number, data: Partial<InsertCourse>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(courses).set(data).where(eq(courses.id, id));
}

export async function deleteCourse(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(courses).where(eq(courses.id, id));
}

// ==================== ALBUM & PHOTO HELPERS ====================

export async function getPublishedAlbums() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(albums).where(eq(albums.published, true)).orderBy(desc(albums.eventDate));
}

export async function getAllAlbums() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(albums).orderBy(desc(albums.createdAt));
}

export async function getAlbumById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(albums).where(eq(albums.id, id)).limit(1);
  return result[0] || null;
}

export async function createAlbum(data: InsertAlbum) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(albums).values(data);
  return result;
}

export async function updateAlbum(id: number, data: Partial<InsertAlbum>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(albums).set(data).where(eq(albums.id, id));
}

export async function deleteAlbum(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(photos).where(eq(photos.albumId, id));
  await db.delete(albums).where(eq(albums.id, id));
}

export async function getPhotosByAlbumId(albumId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(photos).where(eq(photos.albumId, albumId)).orderBy(photos.order);
}

export async function createPhoto(data: InsertPhoto) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(photos).values(data);
}

export async function deletePhoto(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(photos).where(eq(photos.id, id));
}

// ==================== ENROLLMENT HELPERS ====================

export async function getAllEnrollments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(enrollments).orderBy(desc(enrollments.submittedAt));
}

export async function getPendingEnrollments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(enrollments).where(eq(enrollments.status, 'pending')).orderBy(desc(enrollments.submittedAt));
}

export async function createEnrollment(data: InsertEnrollment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(enrollments).values(data);
}

export async function getEnrollmentById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(enrollments).where(eq(enrollments.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateEnrollmentStatus(id: number, status: 'pending' | 'approved' | 'rejected', reviewedBy: number, notes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(enrollments).set({
    status,
    reviewedBy,
    reviewedAt: new Date(),
    notes,
  }).where(eq(enrollments.id, id));
}

// ==================== CONTACT HELPERS ====================

export async function getAllContacts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contacts).orderBy(desc(contacts.submittedAt));
}

export async function getNewContacts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contacts).where(eq(contacts.status, 'new')).orderBy(desc(contacts.submittedAt));
}

export async function createContact(data: InsertContact) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(contacts).values(data);
}

export async function getContactById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(contacts).where(eq(contacts.id, id)).limit(1);
  return result[0] || null;
}

export async function updateContactStatus(id: number, status: 'new' | 'read' | 'replied', notes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(contacts).set({ status, notes }).where(eq(contacts.id, id));
}

// ==================== PARTNER HELPERS ====================

export async function getActivePartners() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(partners).where(eq(partners.active, true)).orderBy(partners.order);
}

export async function getAllPartners() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(partners).orderBy(partners.order);
}

export async function createPartner(data: InsertPartner) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(partners).values(data);
}

export async function updatePartner(id: number, data: Partial<InsertPartner>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(partners).set(data).where(eq(partners.id, id));
}

export async function deletePartner(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(partners).where(eq(partners.id, id));
}

// ==================== VIDEO HELPERS ====================

export async function getActiveVideos() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(videos).where(eq(videos.active, true)).orderBy(videos.order);
}

export async function getAllVideos() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(videos).orderBy(videos.order);
}

export async function createVideo(data: InsertVideo) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(videos).values(data);
}

export async function updateVideo(id: number, data: Partial<InsertVideo>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(videos).set(data).where(eq(videos.id, id));
}

export async function deleteVideo(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(videos).where(eq(videos.id, id));
}
