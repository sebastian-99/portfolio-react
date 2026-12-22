export interface HeroType {
  greeting: string;
  role: string;
  about: string;
  btnProjects: string;
  btnCV: btnCVItems;
  techStack: string;
}

interface btnCVItems {
  title: string;
  url: string;
}
