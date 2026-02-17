import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { tiers } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed data function
  async function seedDatabase() {
    const existingUsers = await storage.getUsers(-1, 1); // Check if any users exist
    if (existingUsers.length === 0) {
      console.log("Seeding database...");
      const dummyUsers = [
        { username: "Alice", bio: "Loves hiking and coffee ☕️", photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", tier: "free", isVerified: true },
        { username: "Bob", bio: "Tech enthusiast 🚀", photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", tier: "plus", isVerified: false },
        { username: "Charlie", bio: "Artist & Designer 🎨", photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6", tier: "gold", isVerified: true },
        { username: "Diana", bio: "Traveler ✈️", photoUrl: "https://images.unsplash.com/photo-1524504388940-b1a1729bd5c2", tier: "free", isVerified: false },
        { username: "Ethan", bio: "Musician 🎸", photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", tier: "platinum", isVerified: true },
      ];
      
      for (const u of dummyUsers) {
        // @ts-ignore - tier is typed strictly but this is seed data
        await storage.createUser(u as any);
      }
      console.log("Seeding complete.");
    }
  }

  // Helper to simulate current user (since we don't have real auth yet)
  // In a real app, this would be middleware extracting ID from session/token
  let SIMULATED_CURRENT_USER_ID = 1; 

  app.get(api.users.list.path, async (req, res) => {
    try {
      const users = await storage.getUsers(SIMULATED_CURRENT_USER_ID);
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get(api.users.me.path, async (req, res) => {
    try {
      // Ensure the simulated user exists, if not create one
      let user = await storage.getUser(SIMULATED_CURRENT_USER_ID);
      if (!user) {
         // Create a default "me" user if ID 1 doesn't exist
         user = await storage.createUser({
           username: "You",
           bio: "Welcome to RealVibe!",
           photoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
           tier: "free",
           isVerified: false
         });
         SIMULATED_CURRENT_USER_ID = user.id;
      }
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: "User not found" });
    }
  });

  app.put(api.users.update.path, async (req, res) => {
    try {
      const input = api.users.update.input.parse(req.body);
      const updated = await storage.updateUser(SIMULATED_CURRENT_USER_ID, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Update failed" });
    }
  });

  app.post(api.users.verify.path, async (req, res) => {
    try {
      const { proof, verification_level } = api.users.verify.input.parse(req.body);
      
      // Here we would verify the proof with World ID API
      // For MVP, we assume success if proof is provided
      
      const updated = await storage.updateUser(SIMULATED_CURRENT_USER_ID, {
        isVerified: true,
        worldId: proof // Store proof/nullifier as ID
      });
      
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: "Verification failed" });
    }
  });

  app.post(api.users.subscribe.path, async (req, res) => {
    try {
      const { plan } = api.users.subscribe.input.parse(req.body);
      
      // Payment verification would happen here (or via webhook)
      
      const updated = await storage.updateUser(SIMULATED_CURRENT_USER_ID, {
        tier: plan
      });
      
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: "Subscription failed" });
    }
  });

  app.post(api.swipes.create.path, async (req, res) => {
    try {
      const input = api.swipes.create.input.parse(req.body);
      
      await storage.createSwipe({
        ...input,
        swiperId: SIMULATED_CURRENT_USER_ID
      });
      
      // Logic for matching? (If target swiped right on me)
      // For now, return random match chance for excitement
      const isMatch = Math.random() > 0.8;
      
      res.status(201).json({ success: true, match: isMatch });
    } catch (err) {
      res.status(400).json({ message: "Swipe failed" });
    }
  });

  // Run seed
  seedDatabase().catch(console.error);

  return httpServer;
}
