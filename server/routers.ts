import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { storagePut } from "./storage";
import { sendEnrollmentConfirmation, sendContactResponse, isWhatsAppConfigured } from "./whatsapp";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ==================== HERO BANNERS ====================
  heroBanners: router({
    getActive: publicProcedure.query(async () => {
      return db.getActiveHeroBanners();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllHeroBanners();
    }),
    
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        imageUrl: z.string(),
        imageKey: z.string(),
        ctaText: z.string().optional(),
        ctaLink: z.string().optional(),
        order: z.number().default(0),
        active: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        return db.createHeroBanner(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        subtitle: z.string().optional(),
        imageUrl: z.string().optional(),
        imageKey: z.string().optional(),
        ctaText: z.string().optional(),
        ctaLink: z.string().optional(),
        order: z.number().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateHeroBanner(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteHeroBanner(input.id);
      }),
  }),

  // ==================== DIFFERENTIALS ====================
  differentials: router({
    getActive: publicProcedure.query(async () => {
      return db.getActiveDifferentials();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllDifferentials();
    }),
    
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        description: z.string(),
        icon: z.string(),
        order: z.number().default(0),
        active: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        return db.createDifferential(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        order: z.number().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateDifferential(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteDifferential(input.id);
      }),
  }),

  // ==================== NEWS ====================
  news: router({
    getPublished: publicProcedure.query(async () => {
      return db.getPublishedNews();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllNews();
    }),
    
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return db.getNewsBySlug(input.slug);
      }),
    
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        slug: z.string(),
        excerpt: z.string().optional(),
        content: z.string(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        category: z.enum(['announcement', 'event', 'achievement', 'general']).default('general'),
        published: z.boolean().default(false),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createNews({ ...input, authorId: ctx.user.id });
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        category: z.enum(['announcement', 'event', 'achievement', 'general']).optional(),
        published: z.boolean().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateNews(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteNews(input.id);
      }),
    
    togglePublish: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const newsItem = await db.getNewsById(input.id);
        if (!newsItem) throw new TRPCError({ code: 'NOT_FOUND' });
        return db.updateNews(input.id, { 
          published: !newsItem.published,
          publishedAt: !newsItem.published ? new Date() : null,
        });
      }),
  }),

  // ==================== IMAGE UPLOAD ====================
  images: router({
    uploadForEditor: protectedProcedure
      .input(z.object({
        file: z.instanceof(Buffer),
        filename: z.string(),
        mimeType: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        const timestamp = Date.now();
        const randomSuffix = Math.random().toString(36).substring(2, 8);
        const fileKey = `news-images/${ctx.user.id}/${timestamp}-${randomSuffix}-${input.filename}`;
        
        const result = await storagePut(fileKey, input.file, input.mimeType);
        return { url: result.url, key: result.key };
      }),
  }),

  // ==================== COURSES ====================
  courses: router({
    getActive: publicProcedure.query(async () => {
      return db.getActiveCourses();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllCourses();
    }),
    
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return db.getCourseBySlug(input.slug);
      }),
    
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        slug: z.string(),
        description: z.string(),
        level: z.enum(['infantil', 'fundamental1', 'fundamental2', 'medio']),
        ageRange: z.string().optional(),
        curriculum: z.string().optional(),
        imageUrl: z.string().optional(),
        imageKey: z.string().optional(),
        active: z.boolean().default(true),
        order: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        return db.createCourse(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        slug: z.string().optional(),
        description: z.string().optional(),
        level: z.enum(['infantil', 'fundamental1', 'fundamental2', 'medio']).optional(),
        ageRange: z.string().optional(),
        curriculum: z.string().optional(),
        imageUrl: z.string().optional(),
        imageKey: z.string().optional(),
        active: z.boolean().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateCourse(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteCourse(input.id);
      }),
  }),

  // ==================== ALBUMS & PHOTOS ====================
  albums: router({
    getPublished: publicProcedure.query(async () => {
      return db.getPublishedAlbums();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllAlbums();
    }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getAlbumById(input.id);
      }),
    
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        description: z.string().optional(),
        eventDate: z.date().optional(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        published: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => {
        return db.createAlbum(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        eventDate: z.date().optional(),
        coverImageUrl: z.string().optional(),
        coverImageKey: z.string().optional(),
        published: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateAlbum(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteAlbum(input.id);
      }),
  }),

  photos: router({
    getByAlbumId: publicProcedure
      .input(z.object({ albumId: z.number() }))
      .query(async ({ input }) => {
        return db.getPhotosByAlbumId(input.albumId);
      }),
    
    create: adminProcedure
      .input(z.object({
        albumId: z.number(),
        imageUrl: z.string(),
        imageKey: z.string(),
        caption: z.string().optional(),
        order: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        return db.createPhoto(input);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deletePhoto(input.id);
      }),
  }),

  // ==================== ENROLLMENTS ====================
  enrollments: router({
    getAll: adminProcedure.query(async () => {
      return db.getAllEnrollments();
    }),
    
    getPending: adminProcedure.query(async () => {
      return db.getPendingEnrollments();
    }),
    
    create: publicProcedure
      .input(z.object({
        studentName: z.string(),
        birthDate: z.date(),
        parentName: z.string(),
        parentEmail: z.string().email(),
        parentPhone: z.string(),
        address: z.string().optional(),
        courseId: z.number().optional(),
        level: z.enum(['infantil', 'fundamental1', 'fundamental2', 'medio']),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createEnrollment(input);
      }),
    
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'approved', 'rejected']),
        notes: z.string().optional(),
        sendWhatsApp: z.boolean().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.updateEnrollmentStatus(input.id, input.status, ctx.user.id, input.notes);
        
        // Enviar confirmação via WhatsApp se aprovado e configurado
        if (input.status === 'approved' && input.sendWhatsApp && isWhatsAppConfigured()) {
          const enrollment = await db.getEnrollmentById(input.id);
          if (enrollment) {
            await sendEnrollmentConfirmation(
              enrollment.parentPhone,
              enrollment.studentName,
              enrollment.level
            );
          }
        }
        
        return { success: true };
      }),
  }),

  // ==================== CONTACTS ====================
  contacts: router({
    getAll: adminProcedure.query(async () => {
      return db.getAllContacts();
    }),
    
    getNew: adminProcedure.query(async () => {
      return db.getNewContacts();
    }),
    
    create: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string(),
        message: z.string(),
      }))
      .mutation(async ({ input }) => {
        return db.createContact(input);
      }),
    
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getContactById(input.id);
      }),
    
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['new', 'read', 'replied']),
        notes: z.string().optional(),
        sendWhatsApp: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateContactStatus(input.id, input.status, input.notes);
        
        // Enviar resposta via WhatsApp se respondido e configurado
        if (input.status === 'replied' && input.sendWhatsApp && isWhatsAppConfigured()) {
          const contact = await db.getContactById(input.id);
          if (contact && contact.phone) {
            await sendContactResponse(
              contact.phone,
              contact.name,
              input.notes || 'Obrigado por entrar em contato conosco!'
            );
          }
        }
        
        return { success: true };
      }),
  }),

  // ==================== PARTNERS ====================
  partners: router({
    getActive: publicProcedure.query(async () => {
      return db.getActivePartners();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllPartners();
    }),
    
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        logoUrl: z.string(),
        logoKey: z.string(),
        website: z.string().optional(),
        order: z.number().default(0),
        active: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        return db.createPartner(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        logoUrl: z.string().optional(),
        logoKey: z.string().optional(),
        website: z.string().optional(),
        order: z.number().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updatePartner(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deletePartner(input.id);
      }),
  }),

  // ==================== VIDEOS ====================
  videos: router({
    getActive: publicProcedure.query(async () => {
      return db.getActiveVideos();
    }),
    
    getAll: adminProcedure.query(async () => {
      return db.getAllVideos();
    }),
    
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        description: z.string().optional(),
        videoUrl: z.string(),
        thumbnailUrl: z.string().optional(),
        thumbnailKey: z.string().optional(),
        category: z.enum(['institutional', 'tour', 'event', 'testimonial']).default('institutional'),
        active: z.boolean().default(true),
        order: z.number().default(0),
      }))
      .mutation(async ({ input }) => {
        return db.createVideo(input);
      }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        videoUrl: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        thumbnailKey: z.string().optional(),
        category: z.enum(['institutional', 'tour', 'event', 'testimonial']).optional(),
        active: z.boolean().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateVideo(id, data);
      }),
    
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteVideo(input.id);
      }),
  }),

  // ==================== PARENT PORTAL ====================
  parents: router({
    getByEmail: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .query(async ({ input }) => {
        return db.getParentByEmail(input.email);
      }),
    
    getStudents: publicProcedure
      .input(z.object({ parentId: z.number() }))
      .query(async ({ input }) => {
        return db.getStudentsByParentId(input.parentId);
      }),
    
    getCommunications: publicProcedure
      .input(z.object({ enrollmentId: z.number() }))
      .query(async ({ input }) => {
        return db.getParentCommunications(input.enrollmentId);
      }),
    
    getUnreadCommunications: publicProcedure
      .input(z.object({ enrollmentId: z.number() }))
      .query(async ({ input }) => {
        return db.getUnreadCommunications(input.enrollmentId);
      }),
    
    getProgress: publicProcedure
      .input(z.object({ enrollmentId: z.number() }))
      .query(async ({ input }) => {
        return db.getStudentProgress(input.enrollmentId);
      }),
    
    markCommunicationAsRead: publicProcedure
      .input(z.object({ communicationId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markCommunicationAsRead(input.communicationId);
        return { success: true };
      }),
    
    createCommunication: adminProcedure
      .input(z.object({
        enrollmentId: z.number(),
        title: z.string(),
        content: z.string(),
        type: z.enum(['announcement', 'alert', 'achievement', 'event', 'report']),
        priority: z.enum(['low', 'normal', 'high']).default('normal'),
      }))
      .mutation(async ({ input }) => {
        await db.createParentCommunication(input);
        return { success: true };
      }),
    
    addProgress: adminProcedure
      .input(z.object({
        enrollmentId: z.number(),
        subject: z.string(),
        grade: z.string().optional(),
        attendance: z.number().optional(),
        behavior: z.string().optional(),
        notes: z.string().optional(),
        reportedAt: z.date(),
      }))
      .mutation(async ({ input }) => {
        await db.createStudentProgress(input);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
