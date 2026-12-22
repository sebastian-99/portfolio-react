export interface SkillsType {
  title: string;
  skills: string[];
  education: {
    title: string;
    educations: EducationItems[];
  };
  certifications: {
    title: string;
    certifications: CertificationsItems[];
  };
}

interface EducationItems {
  degree: string;
  college: string;
}

interface CertificationsItems {
  name: string;
  url?: string;
}
