import type { ProjectItem } from '../types/index.js';

export const projects: ProjectItem[] = [
  {
    id: 'ai-agent-exploration',
    name: 'AI Agent Exploration',
    description: 'Exploration area: creating and configuring AI agents. No documentation added yet.',
    descriptionId: 'Area eksplorasi: membuat dan mengonfigurasi AI agent. Dokumentasi belum ditambahkan.',
    tools: ['AI Agents'],
    placeholderLabel: 'Documentation coming soon.',
    placeholderLabelId: 'Dokumentasi menyusul.',
  },
  {
    id: 'digital-creativity',
    name: 'Digital Creativity',
    description: 'Exploration area: designing in Canva and editing short-form video in CapCut. No documentation added yet.',
    descriptionId: 'Area eksplorasi: mendesain di Canva dan mengedit video pendek di CapCut. Dokumentasi belum ditambahkan.',
    tools: ['Canva', 'CapCut'],
    placeholderLabel: 'Documentation coming soon.',
    placeholderLabelId: 'Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/digital-creativity.jpg`,
  },
  {
    id: 'ai-workflow-exploration',
    name: 'AI Workflow Exploration',
    description: 'Exploration area: exploring AI workflows. No documentation added yet.',
    descriptionId: 'Area eksplorasi: mengeksplorasi alur kerja AI. Dokumentasi belum ditambahkan.',
    tools: ['AI Workflows'],
    placeholderLabel: 'Documentation coming soon.',
    placeholderLabelId: 'Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/ai-workflow.jpg`,
  },
  {
    id: 'computer-technology',
    name: 'Computer Technology',
    description: 'Exploration area: learning computer technology. No documentation added yet.',
    descriptionId: 'Area eksplorasi: mempelajari teknologi komputer. Dokumentasi belum ditambahkan.',
    tools: ['Computer Skills'],
    placeholderLabel: 'Documentation coming soon.',
    placeholderLabelId: 'Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/computer-technology.jpg`,
  },
];
