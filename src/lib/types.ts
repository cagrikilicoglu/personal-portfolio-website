export type ProjectCategory =
  | "commercial"
  | "social"
  | "real-estate"
  | "wedding"
  | "portrait-led"
  | "event"
  | "music";

export type MediaType = "video" | "image";

export type VideoOrientation = "landscape" | "portrait";

export type Project = {
  title: string;
  slug: string;
  category: ProjectCategory;
  year: string;
  client?: string;
  services: string[];
  featured: boolean;
  shortDescription: string;
  fullDescription?: string;
  heroMediaType: MediaType;
  heroMediaUrl: string;
  thumbnailUrl: string;
  videoUrl?: string;
  videoOrientation?: VideoOrientation;
  gallery?: string[];
  credits?: string[];
};

export type PhotoCategory = "portrait" | "wedding" | "headshot" | "travel";

export type PhotoSeries = {
  title: string;
  slug: string;
  category: PhotoCategory;
  coverImageUrl: string;
  images: string[];
  description?: string;
  featured?: boolean;
};
