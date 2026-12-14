import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Ahmad,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n(${values.email.trim()})`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function formatInquiryClipboardText(values: ContactFormValues): string {
  return [
    `From: ${values.name.trim()} <${values.email.trim()}>`,
    `Subject: ${values.subject.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const scrollableDistance = scrollHeight - innerHeight;
  if (scrollableDistance <= 0) {
    return 0;
  }
  const ratio = scrollY / scrollableDistance;
  return Math.min(100, Math.max(0, Math.round(ratio * 100)));
}
