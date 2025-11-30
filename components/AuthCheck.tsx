"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { authService } from "@/lib/services/auth";

export function AuthCheck() {
    const { setUser, setIsLoading } = useStore();

    useEffect(() => {
        const checkAuth = async () => {
            setIsLoading(true);

            // Check if we have a token
            if (!authService.isAuthenticated()) {
                setUser(null);
                setIsLoading(false);
                return;
            }

            // Validate token with backend
            try {
                const user = await authService.getCurrentUser();
                setUser(user);
            } catch (error) {
                console.error('Auth check failed:', error);
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [setUser, setIsLoading]);

    return null;
}
