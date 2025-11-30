"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { meetingsService, CreateMeetingData } from "@/lib/services/meetings";
import { roomsService } from "@/lib/services/rooms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreateMeetingPage() {
    const router = useRouter();
    const [formData, setFormData] = useState<Partial<CreateMeetingData>>({
        locationType: 'ONLINE',
        classification: 'INTERNAL',
        visibility: 'TEAM_ONLY',
        sensitivity: 'NORMAL',
    });

    const { data: rooms } = useQuery({
        queryKey: ["rooms"],
        queryFn: () => roomsService.getRooms(),
    });

    const createMutation = useMutation({
        mutationFn: (data: CreateMeetingData) => meetingsService.createMeeting(data),
        onSuccess: (meeting) => {
            router.push(`/meetings/${meeting.id}`);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.type || !formData.startTime || !formData.endTime) {
            alert("Please fill in all required fields");
            return;
        }

        createMutation.mutate(formData as CreateMeetingData);
    };

    return (
        <div className="container py-8 max-w-2xl">
            <div className="mb-6">
                <Button variant="ghost" asChild className="pl-0 hover:bg-transparent hover:text-primary">
                    <Link href="/meetings">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Meetings
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Schedule New Meeting</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">
                                Meeting Title *
                            </label>
                            <Input
                                placeholder="e.g., Q3 Planning Review"
                                value={formData.title || ''}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Description</label>
                            <textarea
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                placeholder="Meeting description..."
                                value={formData.description || ''}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Start Date & Time *</label>
                                <Input
                                    type="datetime-local"
                                    value={formData.startTime || ''}
                                    onChange={(e) => setFormData({ ...formData, startTime: new Date(e.target.value).toISOString() })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">End Date & Time *</label>
                                <Input
                                    type="datetime-local"
                                    value={formData.endTime || ''}
                                    onChange={(e) => setFormData({ ...formData, endTime: new Date(e.target.value).toISOString() })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Type *</label>
                            <select
                                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                value={formData.type || ''}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                required
                            >
                                <option value="">Select type...</option>
                                <option value="SPRINT_REVIEW">Sprint Review</option>
                                <option value="STANDUP">Standup</option>
                                <option value="ONE_ON_ONE">1-on-1</option>
                                <option value="TEAM_MEETING">Team Meeting</option>
                                <option value="CLIENT_MEETING">Client Meeting</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Location Type *</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm">
                                    <input
                                        type="radio"
                                        name="locationType"
                                        value="ONLINE"
                                        checked={formData.locationType === 'ONLINE'}
                                        onChange={(e) => setFormData({ ...formData, locationType: 'ONLINE' })}
                                    />
                                    Online (Google Meet)
                                </label>
                                <label className="flex items-center gap-2 text-sm">
                                    <input
                                        type="radio"
                                        name="locationType"
                                        value="OFFLINE"
                                        checked={formData.locationType === 'OFFLINE'}
                                        onChange={(e) => setFormData({ ...formData, locationType: 'OFFLINE' })}
                                    />
                                    In-Person
                                </label>
                            </div>
                        </div>

                        {formData.locationType === 'OFFLINE' && (
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Meeting Room</label>
                                <select
                                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                    value={formData.roomId || ''}
                                    onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                                >
                                    <option value="">Select room...</option>
                                    {rooms?.map((room) => (
                                        <option key={room.id} value={room.id}>
                                            {room.name} - {room.building} ({room.capacity} people)
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="pt-4 flex justify-end gap-4">
                            <Button variant="outline" type="button" onClick={() => router.back()}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={createMutation.isPending}>
                                {createMutation.isPending ? "Creating..." : "Create Meeting"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
