import { randomUUID } from "crypto";
import type { CategoryItem, NewsItem } from "@/types/news";

export interface VideoItem {
    id: string;
    title: string;
    url: string;
    date: string;
}

export interface UserRecord {
    id: string;
    name: string;
    email: string;
    role: "admin" | "editor";
}

const initialNews: NewsItem[] = [
    {
        title: "RCVN leads a bold new chapter for regional digital storytelling",
        description:
            "From live coverage to community-first reports, the network is reshaping how the region consumes trusted news.",
        category: "Top Stories",
        author: "RCVN Editorial Desk",
        date: "June 30, 2026",
        image:
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "Regional educators champion innovation in the new school year",
        description: "Schools and communities embrace digital learning tools and public service campaigns.",
        category: "Education",
        author: "Maria Santos",
        date: "July 1, 2026",
        image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    },
    {
        title: "Festival season brings vibrant culture to the heart of the province",
        description: "Street parades, local music, and heritage showcases are drawing thousands of visitors.",
        category: "Festival",
        author: "Rico Dela Cruz",
        date: "June 29, 2026",
        image:
            "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
    },
];

const initialCategories: CategoryItem[] = [
    { name: "Education", description: "Schools, learning, and youth opportunities", slug: "education", icon: "📘" },
    { name: "Festival", description: "Culture, heritage, and celebration", slug: "festival", icon: "🎉" },
    { name: "Top Stories", description: "The biggest headlines of the day", slug: "top-stories", icon: "📰" },
    { name: "Board Passers", description: "Success stories and recognitions", slug: "board-passers", icon: "🎓" },
    { name: "National Top Notcher", description: "Achievements that inspire the nation", slug: "national-top-notcher", icon: "🏅" },
    { name: "Sports News", description: "Live updates and athlete highlights", slug: "sports", icon: "🏀" },
    { name: "Pageants", description: "Beauty, poise, and public service", slug: "pageants", icon: "👑" },
    { name: "Entertainment", description: "Stars, shows, and exclusive features", slug: "entertainment", icon: "🎬" },
];

const initialVideos: VideoItem[] = [
    { id: randomUUID(), title: "Live coverage from the regional launch", url: "https://www.youtube.com/embed/ScMzIvxBSi4", date: "2026-06-30" },
    { id: randomUUID(), title: "Special report on community stories", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", date: "2026-06-28" },
];

const initialUsers: UserRecord[] = [
    { id: randomUUID(), name: "Admin User", email: "admin@rcvnnetwork.com", role: "admin" },
    { id: randomUUID(), name: "Editor User", email: "editor@rcvnnetwork.com", role: "editor" },
];

let newsStore: NewsItem[] = initialNews.map((item) => ({ ...item }));
let categoriesStore: CategoryItem[] = initialCategories.map((item) => ({ ...item }));
let videosStore: VideoItem[] = initialVideos.map((item) => ({ ...item }));
let usersStore: UserRecord[] = initialUsers.map((user) => ({ ...user }));

export function getNewsItems(): NewsItem[] {
    return newsStore;
}

export function addNewsItem(input: Omit<NewsItem, "date"> & { date?: string }) {
    const entry: NewsItem = {
        title: input.title,
        description: input.description,
        category: input.category,
        author: input.author,
        date: input.date ?? new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        image: input.image,
    };
    newsStore = [entry, ...newsStore];
    return entry;
}

export function updateNewsItem(id: string, updates: Partial<NewsItem>) {
    newsStore = newsStore.map((item) => (item.title === id ? { ...item, ...updates } : item));
    return newsStore.find((item) => item.title === id);
}

export function deleteNewsItem(id: string) {
    const before = newsStore.length;
    newsStore = newsStore.filter((item) => item.title !== id);
    return newsStore.length < before;
}

export function getCategoriesItems(): CategoryItem[] {
    return categoriesStore;
}

export function getVideoItems(): VideoItem[] {
    return videosStore;
}

export function addVideoItem(input: { title: string; url: string }) {
    const entry: VideoItem = {
        id: randomUUID(),
        title: input.title,
        url: input.url,
        date: new Date().toISOString().slice(0, 10),
    };
    videosStore = [entry, ...videosStore];
    return entry;
}

export function authenticateUser(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = usersStore.find((item) => item.email.toLowerCase() === normalizedEmail);

    if (!user) {
        return null;
    }

    if (password !== "password123") {
        return null;
    }

    return {
        token: `${user.role}-token`,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}

export function getDashboardStats() {
    return {
        articles: newsStore.length,
        categories: categoriesStore.length,
        videos: videosStore.length,
        users: usersStore.length,
    };
}
