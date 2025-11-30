"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { meetingsService } from "@/lib/services/meetings";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, MapPin, FileText, CheckSquare, ArrowLeft, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export default function MeetingDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const [activeTab, setActiveTab] = useState("agenda");

    const { data: meeting, isLoading } = useQuery({
        queryKey: ["meeting", id],
        queryFn: () => meetingsService.getMeeting(id),
        enabled: !!id,
    });

    if (isLoading) {
        return <div className="container py-8">Loading...</div>;
    }

    if (!meeting) {
        return <div className="container py-8">Meeting not found</div>;
    }

    return (
        <div className="container py-8 space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/meetings">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight">{meeting.title}</h1>
                        <Badge variant="secondary">{meeting.type}</Badge>
                        <Badge variant="outline">{meeting.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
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
                            {meeting.locationType === 'ONLINE' ? (
                                meeting.onlineLink ? (
                                    <a href={meeting.onlineLink} target="_blank" rel="noreferrer" className="hover:underline text-primary flex items-center gap-1">
                                        Google Meet <LinkIcon className="h-3 w-3" />
                                    </a>
                                ) : 'Online'
                            ) : (
                                meeting.location
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="flex border-b">
                        {["agenda", "prerequisites", "outcomes", "files"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px hover:text-primary",
                                    activeTab === tab
                                        ? "border-primary text-primary"
                                        : "border-transparent text-muted-foreground"
                                )}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[300px]">
                        {activeTab === "agenda" && (
                            <div className="space-y-4">
                                {meeting.agendaItems.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">No agenda items yet.</p>
                                ) : (
                                    meeting.agendaItems.map((item, index) => (
                                        <Card key={item.id}>
                                            <CardContent className="p-4 flex gap-4">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                                                    {index + 1}
                                                </div>
                                                <div className="space-y-1 flex-1">
                                                    <h3 className="font-semibold">{item.title}</h3>
                                                    {item.description && (
                                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                                    )}
                                                </div>
                                                {item.duration && (
                                                    <div className="text-sm text-muted-foreground">
                                                        {item.duration}m
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    ))
                                )}
                            </div>
                        )}

                        {activeTab === "prerequisites" && (
                            <div className="space-y-4">
                                {meeting.prerequisites.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">No prerequisites.</p>
                                ) : (
                                    meeting.prerequisites.map((item) => (
                                        <div key={item.id} className="flex items-center gap-3 p-4 border rounded-lg bg-card">
                                            <div className={cn(
                                                "h-5 w-5 rounded border flex items-center justify-center",
                                                item.isCompleted ? "bg-primary border-primary text-primary-foreground" : "border-input"
                                            )}>
                                                {item.isCompleted && <CheckSquare className="h-3.5 w-3.5" />}
                                            </div>
                                            <span className={cn(item.isCompleted && "line-through text-muted-foreground")}>
                                                {item.title}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {activeTab === "outcomes" && (
                            <div className="space-y-4">
                                {meeting.outcomes.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">No action items yet.</p>
                                ) : (
                                    meeting.outcomes.map((item) => (
                                        <Card key={item.id}>
                                            <CardContent className="p-4 flex items-center justify-between">
                                                <div className="space-y-1">
                                                    <h3 className="font-medium">{item.title}</h3>
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Avatar className="h-5 w-5">
                                                            <AvatarFallback>{item.owner.name.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <span>{item.owner.name}</span>
                                                    </div>
                                                </div>
                                                <Badge variant={item.status === 'DONE' ? 'default' : 'outline'}>
                                                    {item.status}
                                                </Badge>
                                            </CardContent>
                                        </Card>
                                    ))
                                )}
                            </div>
                        )}

                        {activeTab === "files" && (
                            <div className="space-y-4">
                                {meeting.googleDocsUrl ? (
                                    <Card>
                                        <CardContent className="p-4 flex items-center gap-3">
                                            <FileText className="h-8 w-8 text-blue-500" />
                                            <div>
                                                <h3 className="font-medium">Meeting Notes</h3>
                                                <a href={meeting.googleDocsUrl} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:underline">
                                                    Open in Google Docs
                                                </a>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <p className="text-muted-foreground text-center py-8">No documents yet.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Participants</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {meeting.attendees.map((attendee) => (
                                    <div key={attendee.id} className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarFallback>{attendee.user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">{attendee.user.name}</p>
                                            <p className="text-xs text-muted-foreground">{attendee.user.email}</p>
                                        </div>
                                        {attendee.isOrganizer && (
                                            <Badge variant="outline" className="text-xs">Organizer</Badge>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {meeting.googleDocsUrl && (
                                <Button className="w-full" variant="outline" asChild>
                                    <a href={meeting.googleDocsUrl} target="_blank" rel="noreferrer">
                                        <FileText className="mr-2 h-4 w-4" /> View Notes
                                    </a>
                                </Button>
                            )}
                            {meeting.onlineLink && (
                                <Button className="w-full" variant="outline" asChild>
                                    <a href={meeting.onlineLink} target="_blank" rel="noreferrer">
                                        <LinkIcon className="mr-2 h-4 w-4" /> Join Meeting
                                    </a>
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
