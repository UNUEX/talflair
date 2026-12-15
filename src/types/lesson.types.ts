// lesson.types.ts
export type ContentType = 'video' | 'presentation' | 'image' | 'document';

export interface VideoContentData {
  url: string;
  type: 'youtube' | 'uploaded' | 'external';
  title?: string;
}

export interface PresentationContentData {
  url: string;
  title?: string;
  fileType?: string;
  fileName?: string;
}

export interface ImageContentData {
  url?: string;
  alt?: string;
  caption?: string;
  textContent?: string;
  displayMode: 'image-only' | 'text-only' | 'image-with-text';
}

export interface DocumentContentData {
  url: string;
  title?: string;
  fileName?: string;
  fileType?: 'pdf' | 'doc' | 'docx' | 'other';
  fileSize?: string;
}

export type ContentData = 
  | VideoContentData 
  | PresentationContentData 
  | ImageContentData
  | DocumentContentData;

export interface LessonContent {
  type: ContentType;
  data: ContentData;
  order: number;
  _id?: string;
}

export interface Lesson {
  title: string;
  order: number;
  duration: number;
  contents: LessonContent[];
}