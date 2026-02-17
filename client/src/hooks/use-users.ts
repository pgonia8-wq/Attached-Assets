import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type UpdateProfileRequest, type VerifyRequest, type SubscribeRequest } from "@shared/routes";
import { z } from "zod";

// ============================================
// User Hooks
// ============================================

// GET /api/users (Discovery feed)
export function useUsers(filters?: { nearby?: boolean; lat?: number; lng?: number }) {
  // Construct query string manually for optional params
  const params = new URLSearchParams();
  if (filters?.nearby) params.append("nearby", "true");
  if (filters?.lat) params.append("lat", filters.lat.toString());
  if (filters?.lng) params.append("lng", filters.lng.toString());
  
  const queryString = params.toString() ? `?${params.toString()}` : "";
  const url = `${api.users.list.path}${queryString}`;

  return useQuery({
    queryKey: [api.users.list.path, filters],
    queryFn: async () => {
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch users");
      return api.users.list.responses[200].parse(await res.json());
    },
    staleTime: 1000 * 60 * 5, // Cache feed for 5 mins
  });
}

// GET /api/users/me
export function useMe() {
  return useQuery({
    queryKey: [api.users.me.path],
    queryFn: async () => {
      const res = await fetch(api.users.me.path, { credentials: "include" });
      if (res.status === 401) return null; // Not logged in
      if (!res.ok) throw new Error("Failed to fetch profile");
      return api.users.me.responses[200].parse(await res.json());
    },
  });
}

// PUT /api/users/me
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updates: UpdateProfileRequest) => {
      const res = await fetch(api.users.update.path, {
        method: api.users.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update profile");
      return api.users.update.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.users.me.path], data);
    },
  });
}

// POST /api/users/verify (World ID)
export function useVerifyUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: VerifyRequest) => {
      const res = await fetch(api.users.verify.path, {
        method: api.users.verify.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Verification failed");
      return api.users.verify.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.users.me.path], data);
    },
  });
}

// POST /api/users/subscribe
export function useSubscribe() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: SubscribeRequest) => {
      const res = await fetch(api.users.subscribe.path, {
        method: api.users.subscribe.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Subscription failed");
      return api.users.subscribe.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.users.me.path], data);
    },
  });
}
