export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  location?: string;
  photographer?: string;
  externalUrl?: string;
  accentColor?: string; // Cor de destaque Pan-Africana (#dd341f | #f8ba01 | #1a7d3c)
}
