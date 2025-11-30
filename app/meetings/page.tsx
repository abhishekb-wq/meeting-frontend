"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { meetingsService } from "@/lib/services/meetings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Calendar, Clock, MapPin, Plus, Search } from "lucide-react";
import { format } from "date-fns";

export default function MeetingsPage() {
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    const { data: meetingsData, isLoading } = useQuery({
        queryKey: ["meetings", search, typeFilter],
        queryFn: () => meetingsService.getMeetings({
            search: search || undefined,
            type: typeFilter !== "all" ? typeFilter : undefined,
        }),
    });

    const meetings = meetingsData?.data || [];

    return (
        <div className="container py-8 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Meetings</h1>
                    <p className="text-muted-foreground">
                        Manage and organize your upcoming sessions.
                    </p>
                </div>
                <Button asChild>
                    <Link href="/meetings/new">
                        <Plus className="mr-2 h-4 w-4" /> New Meeting
                    </Link>
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search meetings..."
                        className="pl-8"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="w-full sm:w-[200px]">
                    <select
                        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="all">All Types</option>
                        <option value="SPRINT_REVIEW">Sprint Review</option>
                        <option value="STANDUP">Standup</option>
                        <option value="ONE_ON_ONE">1-on-1</option>
                        <option value="TEAM_MEETING">Team Meeting</option>
                    </select>
                </div>
            </div>

            <div className="grid gap-4">
                {isLoading ? (
                    <div className="text-center py-12">Loading...</div>
                ) : meetings.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                        No meetings found.
                    </div>
                ) : (
                    meetings.map((meeting) => (
                        <Card key={meeting.id} className="hover:bg-accent/5 transition-colors">
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row gap-4 justify-between">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Link href={`/meetings/${meeting.id}`} className="font-semibold text-lg hover:underline">
                                                {meeting.title}
                                            </Link>
                                            <Badge variant={meeting.classification === 'EXTERNAL' ? 'default' : 'secondary'}>
                                                {meeting.type}
                                            </Badge>
                                            <Badge variant="outline">{meeting.status}</Badge>
                                        </div>
                                        {meeting.description && (
                                            <p className="text-sm text-muted-foreground line-clamp-2">{meeting.description}</p>
                                        )}
                                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                {format(new Date(meeting.startTime), "MMM dd, yyyy")}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {format(new Date(meeting.startTime), "HH:mm")} - {format(new Date(meeting.endTime), "HH:mm")}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                {meeting.locationType === 'ONLINE' ? 'Online' : meeting.location}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="flex -space-x-2">
                                            {meeting.attendees.slice(0, 3).map((attendee) => (
                                                <div key={attendee.id} className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-medium">
                                                    {attendee.user.name.charAt(0)}
                                                </div>
                                            ))}
                                            {meeting.attendees.length > 3 && (
                                                <div className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-medium">
                                                    +{meeting.attendees.length - 3}
                                                </div>
                                            )}
                                        </div>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/meetings/${meeting.id}`}>View Details</Link>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
