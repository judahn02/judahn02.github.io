export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  title: string;
  description: string;
  image?: ProjectImage;
  repoUrl: string;
  liveUrl?: string;
  downloadUrl?: string;
  downloadLabel?: 'Download' | 'Releases' | 'PyPI';
  order: number;
}

export const projects: Project[] = [];
