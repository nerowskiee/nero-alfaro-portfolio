import type { ProjectItem } from '../types/index.js';

export const projects: ProjectItem[] = [
  {
    id: 'ai-agent-exploration',
    name: 'AI Agent Exploration',
    description: 'Exploration area: creating and configuring AI agents. No project documentation added yet.',
    descriptionId: 'Area eksplorasi: membuat dan mengonfigurasi AI agent. Dokumentasi proyek belum ditambahkan.',
    tools: ['AI Agents'],
    placeholderLabel: 'Project placeholder. Documentation coming soon.',
    placeholderLabelId: 'Placeholder proyek. Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/ai-agent.jpg`,
  },
  {
    id: 'digital-creativity',
    name: 'Digital Creativity',
    description: 'Exploration area: designing in Canva and editing short-form video in CapCut. No project documentation added yet.',
    descriptionId: 'Area eksplorasi: mendesain di Canva dan mengedit video pendek di CapCut. Dokumentasi proyek belum ditambahkan.',
    tools: ['Canva', 'CapCut'],
    placeholderLabel: 'Project placeholder. Documentation coming soon.',
    placeholderLabelId: 'Placeholder proyek. Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/digital-creativity.jpg`,
  },
  {
    id: 'ai-workflow-exploration',
    name: 'AI Workflow Exploration',
    description: 'Exploration area: exploring AI workflows. No project documentation added yet.',
    descriptionId: 'Area eksplorasi: mengeksplorasi alur kerja AI. Dokumentasi proyek belum ditambahkan.',
    tools: ['AI Workflows'],
    placeholderLabel: 'Project placeholder. Documentation coming soon.',
    placeholderLabelId: 'Placeholder proyek. Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/ai-workflow.jpg`,
  },
  {
    id: 'computer-technology',
    name: 'Computer Technology',
    description: 'Exploration area: learning computer technology. No project documentation added yet.',
    descriptionId: 'Area eksplorasi: mempelajari teknologi komputer. Dokumentasi proyek belum ditambahkan.',
    tools: ['Computer Skills'],
    placeholderLabel: 'Project placeholder. Documentation coming soon.',
    placeholderLabelId: 'Placeholder proyek. Dokumentasi menyusul.',
    image: `${import.meta.env.BASE_URL}images/projects/computer-technology.jpg`,
  },
];
