export interface CaseStudy {
  id: string;
  projectName: string;
  client: string;
  partners: string[];
  location: string;
  timeline: string;
  workerCount: string;
  capacity?: string;
  scope: string;
  keyDeliverables: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactFormState {
  success: boolean;
  errors?: Record<string, string[]>;
  message?: string;
}
