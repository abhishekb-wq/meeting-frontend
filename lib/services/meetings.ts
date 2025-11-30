import { api } from '../api';
import { Meeting, Prerequisite, ActionItem } from '@/types/api';

export interface CreateMeetingData {
    title: string;
    description?: string;
    type: string;
    classification: 'INTERNAL' | 'EXTERNAL';
    startTime: string;
    endTime: string;
    locationType: 'ONLINE' | 'OFFLINE' | 'HYBRID';
    location?: string;
    roomId?: string;
    visibility?: 'TEAM_ONLY' | 'DEPARTMENT' | 'COMPANY_WIDE';
    sensitivity?: 'NORMAL' | 'CONFIDENTIAL';
    attendees?: string[]; // User IDs
    templateId?: string;
}

export interface MeetingFilters {
    status?: string;
    type?: string;
    departmentId?: string;
    teamId?: string;
    search?: string;
    page?: number;
    limit?: number;
}

export const meetingsService = {
    // List meetings with filters
    async getMeetings(filters?: MeetingFilters): Promise<{ data: Meeting[] }> {
        const { data } = await api.get<{ data: Meeting[] }>('/api/meetings', { params: filters });
        return data;
    },

    // Get single meeting
    async getMeeting(id: string): Promise<Meeting> {
        const { data } = await api.get<Meeting>(`/api/meetings/${id}`);
        return data;
    },

    // Create meeting
    async createMeeting(meetingData: CreateMeetingData): Promise<Meeting> {
        const { data } = await api.post<Meeting>('/api/meetings', meetingData);
        return data;
    },

    // Update meeting
    async updateMeeting(id: string, meetingData: Partial<CreateMeetingData>): Promise<Meeting> {
        const { data } = await api.put<Meeting>(`/api/meetings/${id}`, meetingData);
        return data;
    },

    // Delete meeting
    async deleteMeeting(id: string): Promise<void> {
        await api.delete(`/api/meetings/${id}`);
    },

    // Duplicate meeting
    async duplicateMeeting(id: string): Promise<Meeting> {
        const { data } = await api.post<Meeting>(`/api/meetings/${id}/duplicate`);
        return data;
    },

    // Complete meeting
    async completeMeeting(id: string): Promise<Meeting> {
        const { data } = await api.post<Meeting>(`/api/meetings/${id}/complete`);
        return data;
    },

    // Add prerequisite
    async addPrerequisite(meetingId: string, prerequisite: { title: string; description?: string; documentUrl?: string }): Promise<Prerequisite> {
        const { data } = await api.post<Prerequisite>(`/api/meetings/${meetingId}/prerequisites`, prerequisite);
        return data;
    },

    // Update prerequisite
    async updatePrerequisite(id: string, prerequisite: Partial<Prerequisite>): Promise<Prerequisite> {
        const { data } = await api.put<Prerequisite>(`/api/prerequisites/${id}`, prerequisite);
        return data;
    },

    // Add action item
    async addActionItem(meetingId: string, action: { title: string; description?: string; ownerId: string; dueDate?: string }): Promise<ActionItem> {
        const { data } = await api.post<ActionItem>(`/api/meetings/${meetingId}/actions`, action);
        return data;
    },

    // Update action item
    async updateActionItem(id: string, action: Partial<ActionItem>): Promise<ActionItem> {
        const { data } = await api.put<ActionItem>(`/api/actions/${id}`, action);
        return data;
    },
};
