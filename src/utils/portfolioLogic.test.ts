import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  buildMailtoHref,
  calculateScrollProgress,
  filterProjects,
  formatInquiryClipboardText,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all projects when category is "all"', () => {
  const result = filterProjects(PROJECTS, 'all');
  assert.equal(result.length, 4);
});

test('filterProjects filters Java & OOP projects accurately', () => {
  const result = filterProjects(PROJECTS, 'java');
  assert.equal(result.length, 2);
  assert.ok(result.every((item) => item.category === 'java'));
});

test('filterProjects filters Web Development projects accurately', () => {
  const result = filterProjects(PROJECTS, 'web');
  assert.equal(result.length, 2);
  assert.ok(result.every((item) => item.category === 'web'));
});

test('validateContactForm rejects empty and malformed inputs with clear field errors', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm passes for well-formed inputs', () => {
  const result = validateContactForm({
    name: 'Sara Tariq',
    email: 'sara@example.com',
    subject: 'Internship Opportunity',
    message: 'Hello Ahmad, we enjoyed reviewing your Java and frontend projects.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildMailtoHref encodes subject and body safely', () => {
  const href = buildMailtoHref('khanahmed76408@gmail.com', {
    name: 'Sara Tariq',
    email: 'sara@example.com',
    subject: 'Project Inquiry & Collaboration',
    message: 'Let us connect regarding a software engineering role.',
  });
  assert.ok(href.startsWith('mailto:khanahmed76408@gmail.com?subject='));
  assert.ok(href.includes('Project%20Inquiry%20%26%20Collaboration'));
  assert.ok(href.includes('Sara%20Tariq'));
});

test('formatInquiryClipboardText formats sender, subject, and message clearly', () => {
  const text = formatInquiryClipboardText({
    name: 'Ali',
    email: 'ali@example.com',
    subject: 'Hello',
    message: 'Testing clipboard export format.',
  });
  assert.match(text, /From: Ali <ali@example\.com>/);
  assert.match(text, /Subject: Hello/);
});

test('calculateScrollProgress clamps percentage between 0 and 100', () => {
  assert.equal(calculateScrollProgress(0, 2000, 1000), 0);
  assert.equal(calculateScrollProgress(500, 2000, 1000), 50);
  assert.equal(calculateScrollProgress(1500, 2000, 1000), 100);
  assert.equal(calculateScrollProgress(100, 900, 900), 0);
});
