"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "@/lib/services/auth";
import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthCallbackPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { setUser } = useStore();

    useEffect(() => {
        const handleCallback = async () => {
            const code = searchParams.get('code');
            const error = searchParams.get('error');

            if (error) {
                console.error('OAuth error:', error);
                router.push('/?error=auth_failed');
                return;
            }

            if (!code) {
                router.push('/?error=no_code');
                return;
            }

            try {
                const { user } = await authService.handleGoogleCallback(code);
                setUser(user);
                router.push('/dashboard');
            } catch (err) {
                console.error('Callback error:', err);
                router.push('/?error=callback_failed');
            }
        };

        handleCallback();
    }, [searchParams, router, setUser]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <Card className="w-[400px]">
                <CardHeader>
                    <CardTitle>Authenticating...</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                    <p className="text-center text-sm text-muted-foreground">
                        Please wait while we complete your sign-in.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
