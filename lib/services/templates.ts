import { api } from '../api';
import { MeetingTemplate } from '@/types/api';

export const templatesService = {
    // List templates
    async getTemplates(): Promise<MeetingTemplate[]> {
        const { data } = await api.get<MeetingTemplate[]>('/api/templates');
        return data;
    },

    // Get single template
    async getTemplate(id: string): Promise<MeetingTemplate> {
        const { data } = await api.get<MeetingTemplate>(`/api/templates/${id}`);
        return data;
    },

    // Create template
    async createTemplate(template: Omit<MeetingTemplate, 'id'>): Promise<MeetingTemplate> {
        const { data } = await api.post<MeetingTemplate>('/api/templates', template);
        return data;
    },

    // Update template
    async updateTemplate(id: string, template: Partial<MeetingTemplate>): Promise<MeetingTemplate> {
        const { data } = await api.put<MeetingTemplate>(`/api/templates/${id}`, template);
        return data;
    },
};
