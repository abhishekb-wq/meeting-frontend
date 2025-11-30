"use client";

import { useQuery } from "@tanstack/react-query";
import { templatesService } from "@/lib/services/templates";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, LayoutTemplate, MoreHorizontal } from "lucide-react";

export default function TemplatesPage() {
    const { data: templates, isLoading } = useQuery({
        queryKey: ["templates"],
        queryFn: () => templatesService.getTemplates(),
    });

    return (
        <div className="container py-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
                    <p className="text-muted-foreground">
                        Manage reusable meeting structures and agendas.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Template
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {isLoading ? (
                    <div className="col-span-full text-center py-12">Loading...</div>
                ) : !templates || templates.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No templates found.
                    </div>
                ) : (
                    templates.map((template) => (
                        <Card key={template.id} className="hover:bg-accent/5 transition-colors cursor-pointer">
                            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                                <div className="space-y-1">
                                    <CardTitle className="text-base font-semibold">
                                        {template.name}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-2">
                                        {template.description || 'No description'}
                                    </CardDescription>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <Badge variant="outline">{template.type}</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <LayoutTemplate className="h-4 w-4" />
                                        <span>{template.defaultDuration || 60} min</span>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
