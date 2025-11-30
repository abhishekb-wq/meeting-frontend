"use client";

import { useQuery } from "@tanstack/react-query";
import { useStore } from "@/store/useStore";
import { meetingsService } from "@/lib/services/meetings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, CheckSquare, Clock } from "lucide-react";
import { format } from "date-fns";

export default function DashboardPage() {
    const { user, isLoading: userLoading } = useStore();

    const { data: meetingsData } = useQuery({
        queryKey: ["meetings", "upcoming"],
        queryFn: () => meetingsService.getMeetings({ status: 'SCHEDULED', limit: 10 }),
        enabled: !!user,
    });

    const meetings = meetingsData?.data || [];
    const upcomingMeetings = meetings.filter(m => new Date(m.startTime) > new Date());
    const todayMeetings = upcomingMeetings.filter(m => {
        const meetingDate = new Date(m.startTime);
        const today = new Date();
        return meetingDate.toDateString() === today.toDateString();
    });

    // Count action items (outcomes) from all meetings
    const actionItems = meetings.flatMap(m => m.outcomes || []);
    const pendingActions = actionItems.filter(a => a.status === 'PENDING');

    if (userLoading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!user) {
        return (
            <div className="container py-10">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Please login to view your dashboard.</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="container py-8 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <Button asChild>
                    <Link href="/meetings/new">New Meeting</Link>
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Upcoming Meetings
                        </CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{upcomingMeetings.length}</div>
                        <p className="text-xs text-muted-foreground">
                            {todayMeetings.length} today
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Action Items
                        </CardTitle>
                        <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{actionItems.length}</div>
                        <p className="text-xs text-muted-foreground">
                            {pendingActions.length} pending
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Meetings
                        </CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{meetings.length}</div>
                        <p className="text-xs text-muted-foreground">
                            All time
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Today's Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {todayMeetings.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No meetings scheduled for today
                                </p>
                            ) : (
                                todayMeetings.map((meeting) => (
                                    <Link key={meeting.id} href={`/meetings/${meeting.id}`} className="flex items-center hover:bg-accent/5 p-2 rounded transition-colors">
                                        <div className="ml-4 space-y-1 flex-1">
                                            <p className="text-sm font-medium leading-none">{meeting.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {format(new Date(meeting.startTime), "HH:mm")} - {format(new Date(meeting.endTime), "HH:mm")}
                                            </p>
                                        </div>
                                        <div className="ml-auto font-medium text-sm">
                                            {meeting.locationType === 'ONLINE' ? 'Online' : meeting.location}
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>My Action Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {pendingActions.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No pending action items
                                </p>
                            ) : (
                                pendingActions.slice(0, 5).map((action) => (
                                    <div key={action.id} className="flex items-center">
                                        <CheckSquare className="mr-2 h-4 w-4" />
                                        <span className="text-sm font-medium line-clamp-1">
                                            {action.title}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
