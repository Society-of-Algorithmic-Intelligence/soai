export type IntelligenceX2027Photo = {
  src: string;
  thumb?: string;
  alt: string;
  caption?: string;
};

export type IntelligenceX2027PhotoGallery = {
  id: string;
  title: string;
  photos: IntelligenceX2027Photo[];
};

export const intelligenceX2027PhotoGalleries: IntelligenceX2027PhotoGallery[] = [];
