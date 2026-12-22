export interface ProjectsType {
  title: string;
  projects: ProjectsItems[];
}

interface ProjectsItems {
  name: string;
  description: string;
}
