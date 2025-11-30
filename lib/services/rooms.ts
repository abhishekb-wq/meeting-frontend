import { api } from '../api';
import { MeetingRoom } from '@/types/api';

export const roomsService = {
    // List rooms
    async getRooms(): Promise<MeetingRoom[]> {
        const { data } = await api.get<MeetingRoom[]>('/api/rooms');
        return data;
    },

    // Check room availability
    async checkAvailability(params: { startTime: string; endTime: string; roomId?: string }): Promise<any> {
        const { data } = await api.get('/api/rooms/availability', { params });
        return data;
    },

    // Create room
    async createRoom(room: Omit<MeetingRoom, 'id'>): Promise<MeetingRoom> {
        const { data } = await api.post<MeetingRoom>('/api/rooms', room);
        return data;
    },
};
