// Instructions for updating media:
// 1. YouTube: Upload an unlisted video to your YouTube channel. Copy the video ID (from the watch?v= parameter).
//    Add { type: "youtube", id: "YOUR_ID" } to the item's media property.
// 2. MP4: Place short, optimized .mp4 preview clips in the /public/videos folder (or use absolute URLs).
//    Add { type: "mp4", src: "/videos/your_clip.mp4", poster?: "optional_poster_url.jpg" } to the media property.
// 3. Image: Standard image entries for Photography or fallbacks.
//    Add { type: "image", src: "image_url.jpg" } to the media property.

import stampedeVThumb from '@/assets/portfolio-imgs/stampede_v.jpg';
import socalityThumb from '@/assets/portfolio-imgs/socality.jpg';
import breezyThumb from '@/assets/portfolio-imgs/breezy.jpg';
import expoThumb from '@/assets/portfolio-imgs/calgary_expo.jpg';
import nycThumb from '@/assets/portfolio-imgs/nyc.jpg';
import stampedeHThumb from '@/assets/portfolio-imgs/stampede_h.jpg';
import theyyamThumb from '@/assets/portfolio-imgs/theyyam.jpg';
import sakuraThumb from '@/assets/portfolio-imgs/sakura.jpg';
import chinookThumb from '@/assets/portfolio-imgs/chinook.jpg';
import duskyThumb from '@/assets/portfolio-imgs/dusky.jpg';
import donHoney from '@/assets/portfolio-imgs/donHoney.jpg';


export const WORK_CATEGORIES = [
    "All",
    "Events & Festivals",
    "Creative / Model Work",
    "Dance Videos",
    "YouTube & Cinematic",
    "Brand Ad Campaigns"
] as const;

export type Category = (typeof WORK_CATEGORIES)[number];
export type Orientation = "vertical" | "horizontal";

export interface WorkItem {
    id: string;
    title: string;
    category: Category;
    brand?: string;
    year?: string;
    description?: string;
    /**
     * Local grid thumbnail. Optional — omit it for YouTube items and the
     * still is pulled straight from YouTube instead (see getThumbnailUrl).
     */
    thumbnailUrl?: string;
    orientation: Orientation;
    media:
    | { type: "youtube"; id: string }
    | { type: "mp4"; src: string; poster?: string }
    | { type: "image"; src: string; alt?: string };
}

/**
 * YouTube's own still for a video.
 *
 * Shorts must use `oar2.jpg` (the original-aspect-ratio frame, a true 9:16
 * image). `maxresdefault.jpg` always comes back 1280x720, so a vertical video
 * arrives pillarboxed and any object-cover crop throws away most of the frame.
 * Widescreen uploads use `maxresdefault.jpg` as usual.
 */
export function youtubeThumbnail(id: string, orientation: Orientation): string {
    return orientation === "vertical"
        ? `https://i.ytimg.com/vi/${id}/oar2.jpg`
        : `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

/** Grid thumbnail for a work item: the local asset when there is one, else YouTube's. */
export function getThumbnailUrl(item: WorkItem): string {
    if (item.thumbnailUrl) return item.thumbnailUrl;

    switch (item.media.type) {
        case "youtube":
            return youtubeThumbnail(item.media.id, item.orientation);
        case "image":
            return item.media.src;
        case "mp4":
            return item.media.poster ?? "";
    }
}

// Wherever this is displayed, label it "Brands featured in campaigns I've shot" —
// never "Clients." These are brands that appeared in campaign work, not direct clients.
export const brands = [
    "Turo",
    "FYidoctors",
    "CrossIron Mills",
    "New Chapter",
    "Lagostina",
    "HomeSense",
    "Kohinoor Jewellers"
];

// Grid order follows this array (FeaturedWork only filters, never sorts), so the
// first entry here is the first tile in "All" and in its own category.
export const portfolioWork: WorkItem[] = [
    {
        id: "29",
        title: "Etihad | First Flight to Calgary",
        category: "Events & Festivals",
        brand: "AbsoluteXM",
        year: "2026",
        description: "Event coverage of Etihad Airways' inaugural Calgary landing — the arrival, the ceremony, and the guests on the ground.",
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "_jYSObSMrVU"
        }
    },
    {
        id: "9",
        title: "Calgary Stampede Highlights",
        category: "Events & Festivals",
        brand: "Self",
        year: "2023",
        description: "High-energy event recap capturing the sights, sounds, and excitement of the Greatest Outdoor Show on Earth.",
        thumbnailUrl: stampedeVThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "bF7oOC1obaM"
        }
    },
    {
        id: "10",
        title: "Canon Calgary Creative Event",
        category: "Events & Festivals",
        brand: "Self",
        year: "2024",
        description: "A creative event hosted by Canon Canada x Socality for photographers and videographers to showcase their work.",
        thumbnailUrl: socalityThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "iCkywsCNR3k"
        }
    },
    {
        id: "11",
        title: "Breezy City Nights",
        category: "Creative / Model Work",
        brand: "Self",
        year: "2023",
        description: "Moody, neon lit model shoot focusing on city lights.",
        thumbnailUrl: breezyThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "9wnLMJIo8Hs"
        }
    },
    {
        id: "12",
        title: "Calgary Expo",
        category: "Events & Festivals",
        brand: "Self",
        year: "2024",
        description: "A recap of the Calgary Expo, showcasing the best cosplays and moments from the event.",
        thumbnailUrl: expoThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "odX7MSitVXY"
        }
    },
    {
        id: "13",
        title: "Chinook Blast | Winter Festival",
        category: "Events & Festivals",
        brand: "Self",
        year: "2024",
        description: "A recap of the Chinook Blast | Winter Festival, showcasing the best moments from the event.",
        thumbnailUrl: chinookThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "MF4LoAL88-0"
        }
    },
    {
        id: "14",
        title: "New York City | The Dream",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2026",
        description: "A cinematic visual journey through the neon-lit streets of New York City. Focusing on atmosphere and sound design.",
        thumbnailUrl: nycThumb,
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "GaxOkn-SYLU"
        }
    },
    {
        id: "15",
        title: "Calgary Stampede | The Greatest Outdoor Show on Earth",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2023",
        description: "A short cinematic sequence exploring the Calgary Stampede, showcasing the best moments from the event.",
        thumbnailUrl: stampedeHThumb,
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "B8yTYXH2MK4"
        }
    },
    {
        id: "16",
        title: "Theyyam",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2026",
        description: "A short cinematic sequence exploring the Theyyam, showcasing the best moments from the event.",
        thumbnailUrl: theyyamThumb,
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "5TuU77QUwxs"
        }
    },
    {
        id: "17",
        title: "Sakura Days | Japan Fair | Vancouver",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2025",
        description: "A short cinematic sequence exploring the Sakura Days | Japan Fair | Vancouver, showcasing the best moments from the event.",
        thumbnailUrl: sakuraThumb,
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "KvPjKkpsask"
        }
    },
    {
        id: "18",
        title: "Dusky Evenings",
        category: "Creative / Model Work",
        brand: "Self",
        year: "2026",
        description: "Moody, shoot during dusk",
        thumbnailUrl: duskyThumb,
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "lhxsGc99CYU"
        }
    },
    {
        id: "19",
        title: "Gender Reveal",
        category: "Events & Festivals",
        brand: "Don & Honey",
        year: "2026",
        description: "Intimate event of a group of friends, celebrating a gender reveal of the first baby",
        thumbnailUrl: donHoney,
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "DD1ChcZffjE"
        }
    },
    {
        id: "20",
        title: "Shot on Canon | Carnival After Dark",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2026",
        description: "Night cinematography on the Calgary Stampede midway — neon ride light, long lenses, and a grade built around deep blue hour.",
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "r1Jsa6CBwQU"
        }
    },
    {
        id: "21",
        title: "Tulips of Fraser Valley | British Columbia",
        category: "YouTube & Cinematic",
        brand: "Nebulatic",
        year: "2026",
        description: "A spring trip through British Columbia's tulip fields, shot at golden hour with the snow-capped peaks sitting behind the colour.",
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "L4arcPt13FE"
        }
    },
    {
        id: "22",
        title: "Batman Branded Specs",
        category: "Brand Ad Campaigns",
        year: "2026",
        description: "Low-key product lighting study on a Batman collectible — one hard key, a deep red wash, and slow push-ins. Cut as a branded short.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "_ErWwcxMrEQ"
        }
    },
    {
        id: "23",
        title: "Elamma Tulasi | An Interlude",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2026",
        description: "Portrait-led studio interlude — teal rim light against a black backdrop, held on a single sustained take.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "cR4TFDesdZE"
        }
    },
    {
        id: "24",
        title: "Chennai Senthamizh",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2026",
        description: "Handheld two-dancer piece shot on open parkland under soft overcast Calgary light.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "baKXyxkRuSg"
        }
    },
    {
        id: "25",
        title: "Unnai Kaanadhu Naan | Dance Cover",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2026",
        description: "Silhouette study lit through a fabric scrim, so the choreography reads purely as shape and movement.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "8wUZcyNaHKg"
        }
    },
    {
        id: "26",
        title: "Pavazhamalli",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2026",
        description: "Warm-lit studio duet on a draped backdrop, framed to keep both dancers full-length in vertical.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "6qqkrK0I8G0"
        }
    },
    {
        id: "27",
        title: "Narumugaye | Dance Cover",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2024",
        description: "Longer-form outdoor cover of the AR Rahman track, shot in a lilac grove at golden hour. Featuring Aparna & Durga.",
        orientation: "horizontal",
        media: {
            type: "youtube",
            id: "fy4C5p2fSVs"
        }
    },
    {
        id: "28",
        title: "Magudi Magudi",
        category: "Dance Videos",
        brand: "Urban Krithys",
        year: "2026",
        description: "Street cover against the glass facades of downtown Calgary — wide, close, and moving with the dancers.",
        orientation: "vertical",
        media: {
            type: "youtube",
            id: "XWqOyqdPWoY"
        }
    },
];
