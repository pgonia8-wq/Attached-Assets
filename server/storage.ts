import { db } from "./db";
import {
  users, swipes,
  type User, type InsertUser, type Swipe, type InsertSwipe
} from "@shared/schema";
import { eq, ne, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByWorldId(worldId: string): Promise<User | undefined>;
  getUsers(currentUserId: number, limit?: number): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<InsertUser>): Promise<User>;
  createSwipe(swipe: InsertSwipe): Promise<Swipe>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByWorldId(worldId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.worldId, worldId));
    return user;
  }

  async getUsers(currentUserId: number, limit = 20): Promise<User[]> {
    // Simple implementation: Get users that aren't me
    // In a real app, we'd filter out already swiped users
    return await db.select()
      .from(users)
      .where(ne(users.id, currentUserId))
      .limit(limit);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<InsertUser>): Promise<User> {
    const [user] = await db.update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async createSwipe(insertSwipe: InsertSwipe): Promise<Swipe> {
    const [swipe] = await db.insert(swipes).values(insertSwipe).returning();
    
    // Decrement swipes left if not premium? Logic can be here or in route.
    // For now just record it.
    
    return swipe;
  }
}

export const storage = new DatabaseStorage();
