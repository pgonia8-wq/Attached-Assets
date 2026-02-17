import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tiers = ["free", "plus", "gold", "platinum"] as const;

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  worldId: text("world_id").unique(), // Nullable if not verified yet
  username: text("username").notNull(),
  bio: text("bio"),
  photoUrl: text("photo_url"),
  tier: text("tier", { enum: tiers }).default("free").notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  invisible: boolean("invisible").default(false).notNull(),
  location: jsonb("location").$type<{ lat: number; lng: number }>(), // Simple location storage
  safeZones: jsonb("safe_zones").$type<{ lat: number; lng: number; radius: number }[]>(),
  blockedContacts: text("blocked_contacts").array(),
  swipesLeftToday: integer("swipes_left_today").default(10).notNull(), // Daily limit tracker
  lastSwipeReset: timestamp("last_swipe_reset").defaultNow(),
});

export const swipes = pgTable("swipes", {
  id: serial("id").primaryKey(),
  swiperId: integer("swiper_id").notNull(),
  targetId: integer("target_id").notNull(),
  direction: text("direction", { enum: ["left", "right", "super"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({ 
  id: true, 
  swipesLeftToday: true, 
  lastSwipeReset: true 
});

export const insertSwipeSchema = createInsertSchema(swipes).omit({ 
  id: true, 
  createdAt: true 
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Swipe = typeof swipes.$inferSelect;
export type InsertSwipe = z.infer<typeof insertSwipeSchema>;

// Request Types
export type UpdateProfileRequest = Partial<InsertUser>;
export type SwipeRequest = { targetId: number; direction: "left" | "right" | "super" };
export type VerifyRequest = { proof: string; verification_level: string };
export type SubscribeRequest = { plan: typeof tiers[number] };
