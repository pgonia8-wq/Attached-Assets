import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type SwipeRequest } from "@shared/routes";

export function useSwipe() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: SwipeRequest) => {
      const res = await fetch(api.swipes.create.path, {
        method: api.swipes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) throw new Error("Swipe failed");
      return api.swipes.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      // In a real app, if data.match is true, trigger a match modal
      if (data.match) {
        console.log("It's a match!");
      }
      // We don't necessarily need to invalidate the feed immediately to keep it snappy,
      // but we could if we wanted to remove the swiped user from cache.
    },
  });
}
