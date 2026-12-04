import { usePage } from '@inertiajs/react';

interface AuthProps {
    user?: {
        id: number;
        name: string;
        email: string;
    } | null;
    permissions?: string[];
    roles?: string[];
}

interface SharedProps {
    auth?: AuthProps;
}

export function useCan() {
    const { auth } = usePage<SharedProps>().props;

    const permissions = auth?.permissions ?? [];
    const roles = auth?.roles ?? [];

    const can = (permission: string): boolean => {
        return permissions.includes(permission);
    };

    const hasRole = (role: string): boolean => {
        return roles.includes(role);
    };

    return {
        can,
        hasRole,
        permissions,
        roles,
    };
}