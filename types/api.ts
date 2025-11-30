// TypeScript types for API responses

export interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    avatar?: string;
    googleOAuthId?: string;
    departmentId?: string;
    createdAt: string;
    updatedAt: string;
}

export interface MeetingAttendee {
    id: string;
    userId: string;
    user: User;
    isMandatory: boolean;
    isOrganizer: boolean;
    isPresenter: boolean;
    status: 'NOT_RESPONDED' | 'ACCEPTED' | 'DECLINED' | 'TENTATIVE';
    respondedAt?: string;
}

export interface AgendaItem {
    id: string;
    title: string;
    description?: string;
    order: number;
    duration?: number;
    presenterId?: string;
    followUps?: FollowUp[];
}

export interface FollowUp {
    id: string;
    description: string;
    ownerId: string;
    status: 'PENDING' | 'IN_PROGRESS' | 'DONE';
    dueDate?: string;
}

export interface Prerequisite {
    id: string;
    title: string;
    description?: string;
    documentUrl?: string;
    isCompleted: boolean;
}

export interface ActionItem {
    id: string;
    title: string;
    description?: string;
    ownerId: string;
    owner: User;
    status: 'PENDING' | 'IN_PROGRESS' | 'DONE';
    priority?: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: string;
}

export interface MeetingDocument {
    id: string;
    title: string;
    url: string;
    type: string;
    fileSize?: number;
    uploadedBy: string;
}

export interface Meeting {
    id: string;
    title: string;
    description?: string;
    type: string;
    classification: 'INTERNAL' | 'EXTERNAL';
    externalCategory?: string;
    startTime: string;
    endTime: string;
    duration: number;
    locationType: 'ONLINE' | 'OFFLINE' | 'HYBRID';
    location?: string;
    onlineLink?: string;
    roomId?: string;
    visibility: 'TEAM_ONLY' | 'DEPARTMENT' | 'COMPANY_WIDE';
    sensitivity: 'NORMAL' | 'CONFIDENTIAL';
    creatorId: string;
    creator: User;
    googleCalendarEventId?: string;
    googleDocsUrl?: string;
    status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    attendees: MeetingAttendee[];
    agendaItems: AgendaItem[];
    prerequisites: Prerequisite[];
    outcomes: ActionItem[];
    documents: MeetingDocument[];
    createdAt: string;
    updatedAt: string;
}

export interface MeetingTemplate {
    id: string;
    name: string;
    description?: string;
    type: string;
    defaultAgenda?: string;
    defaultPrerequisites?: string;
    defaultDuration?: number;
}

export interface MeetingRoom {
    id: string;
    name: string;
    building: string;
    floor: string;
    capacity: number;
    hasDisplay: boolean;
    hasWhiteboard: boolean;
    hasVC: boolean;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface GoogleAuthUrlResponse {
    url: string;
}
