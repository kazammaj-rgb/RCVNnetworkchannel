import type { CategoryItem, NewsItem } from "@/types/news";

export const featuredStory: NewsItem = {
    title: "RCVN leads a bold new chapter for regional digital storytelling",
    description:
        "From live coverage to community-first reports, the network is reshaping how the region consumes trusted news.",
    category: "Top Stories",
    author: "RCVN Editorial Desk",
    date: "June 30, 2026",
    image:
        "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
};

export const latestNews: NewsItem[] = [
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
    {
        title: "Board passers celebrate a proud milestone for families",
        description: "A record-breaking list of qualifiers is inspiring the next generation of professionals.",
        category: "Board Passers",
        author: "Jhen Natividad",
        date: "June 28, 2026",
        image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    },
    {
        title: "Athletes shine in a weekend of high-stakes competition",
        description: "Live play-by-play action and post-game interviews keep audiences engaged throughout the night.",
        category: "Sports",
        author: "Leo Villanueva",
        date: "June 27, 2026",
        image:
            "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
    },
];

export const categories: CategoryItem[] = [
    { name: "Education", description: "Schools, learning, and youth opportunities", slug: "education", icon: "📘" },
    { name: "Festival", description: "Culture, heritage, and celebration", slug: "festival", icon: "🎉" },
    { name: "Top Stories", description: "The biggest headlines of the day", slug: "top-stories", icon: "📰" },
    { name: "Board Passers", description: "Success stories and recognitions", slug: "board-passers", icon: "🎓" },
    { name: "National Top Notcher", description: "Achievements that inspire the nation", slug: "national-top-notcher", icon: "🏅" },
    { name: "Sports News", description: "Live updates and athlete highlights", slug: "sports", icon: "🏀" },
    { name: "Pageants", description: "Beauty, poise, and public service", slug: "pageants", icon: "👑" },
    { name: "Entertainment", description: "Stars, shows, and exclusive features", slug: "entertainment", icon: "🎬" },
];

export const stats = [
    { value: "120+", label: "Articles" },
    { value: "25K+", label: "Followers" },
    { value: "500+", label: "Videos" },
    { value: "50+", label: "Events Covered" },
];

export const videoHighlights = [
    {
        title: "Live coverage from the regional launch",
        url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    },
    {
        title: "Special report on community stories",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
];
