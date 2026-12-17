// "What's new at HELLOMED" items, managed in the admin dashboard
// (Admin → Manage Carousel: add / edit / reorder / delete, no code change).
// Fetched on the server so news text is in the initial HTML for Google/AI
// crawlers; revalidated hourly like clinic hours. The carousel component
// still receives the same items the admin edits — no hard-coded news copy.
import { CarouselItem } from "@/lib/types/carousel";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://hellomed-api.com/api/v1/";

export async function fetchNewsItems(): Promise<CarouselItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}carousel/`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return [];
    const data = (await response.json()) as CarouselItem[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
