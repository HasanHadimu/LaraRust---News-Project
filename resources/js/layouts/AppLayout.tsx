
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    KeyRound,
    LayoutDashboard,
    LogOut,
    Menu,
    Newspaper,
    ShieldCheck,
    UserRound,
    Users,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

import { AppLogo } from '@/components/AppLogo';
import { Avatar } from '@/components/ui/Avatar';
import {
    DropdownButton,
    DropdownLink,
    DropdownSeparator,
    Dropdown,
} from '@/components/ui/Dropdown';
import { Spinner } from '@/components/ui/Spinner';
import { Toaster } from '@/components/ui/Toaster';
import { useCan } from '@/hooks/useCan';
import { usePageNavigation } from '@/hooks/usePageNavigation';
import { cn } from '@/lib/utils';
import ToastNotification from '../components/ToastNotification';

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface SharedProps {
    auth?: {
        user: AuthUser | null;
        permissions: string[];
        roles: string[];
    };
}

interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    permission?: string;
}

interface Breadcrumb {
    label: string;
    href?: string;
}

interface AppLayoutProps {
    title: string;
    breadcrumbs?: Breadcrumb[];
    children: ReactNode;
}

const navigation: {
    label?: string;
    items: NavItem[];
}[] = [
    {
        items: [
            {
                href: '/dashboard',
                label: 'Dashboard',
                icon: LayoutDashboard,
            },
        ],
    },
    {
        label: 'Content Management',
        items: [
            {
                href: '/berita',
                label: 'Berita',
                icon: Newspaper,
            },
        ],
    },
    {
        label: 'Management',
        items: [
            {
                href: '/users',
                label: 'Users',
                icon: Users,
                permission: 'users.view',
            },
            {
                href: '/roles',
                label: 'Roles',
                icon: ShieldCheck,
                permission: 'roles.view',
            },
            {
                href: '/permissions',
                label: 'Permissions',
                icon: KeyRound,
                permission: 'permissions.view',
            },
        ],
    },
    {
        label: 'Account',
        items: [
            {
                href: '/profile',
                label: 'Profile',
                icon: UserRound,
            },
        ],
    },
];

export default function AppLayout({
    title,
    breadcrumbs = [],
    children,
}: AppLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigating = usePageNavigation();

    useEffect(() => {
        document.body.style.overflow = sidebarOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [sidebarOpen]);

    return (
        <>
            <Head title={title} />
            <Toaster />
            <ToastNotification />

            <div className="min-h-screen bg-slate-50">
                <Sidebar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <div className="min-h-screen lg:pl-72">
                    {/* HEADER */}
                    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur-md sm:px-6 lg:px-8">
                        <button
                            type="button"
                            aria-label="Open navigation"
                            onClick={() => setSidebarOpen(true)}
                            className="flex size-10 shrink-0 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 lg:hidden"
                        >
                            <Menu size={21} />
                        </button>

                        {/* BREADCRUMB */}
                        <nav
                            aria-label="Breadcrumb"
                            className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden text-xs sm:text-sm"
                        >
                            {breadcrumbs.map((crumb, index) => (
                                <span
                                    key={`${crumb.label}-${index}`}
                                    className="flex min-w-0 shrink items-center gap-2"
                                >
                                    {index > 0 && (
                                        <span className="shrink-0 text-slate-300">
                                            /
                                        </span>
                                    )}

                                    {crumb.href ? (
                                        <Link
                                            href={crumb.href}
                                            className="truncate text-slate-500 hover:text-slate-900"
                                        >
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span className="truncate text-slate-500">
                                            {crumb.label}
                                        </span>
                                    )}
                                </span>
                            ))}

                            {breadcrumbs.length > 0 && (
                                <span className="shrink-0 text-slate-300">
                                    /
                                </span>
                            )}

                            <span className="min-w-0 truncate font-semibold text-slate-900">
                                {title}
                            </span>
                        </nav>

                        {/* HEADER RIGHT */}
                        <div className="ml-auto flex shrink-0 items-center gap-2">
                            {navigating && (
                                <Spinner className="size-5 text-brand-600" />
                            )}

                            <UserMenu />
                        </div>
                    </header>

                    {/* CONTENT */}
                    <main className="relative mx-auto w-full max-w-[1600px] px-3 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
                        {children}

                        {navigating && (
                            <div className="absolute inset-0 z-20 flex items-start justify-center bg-slate-50/60 pt-32 backdrop-blur-[1px] sm:pt-40">
                                <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-lg">
                                    <Spinner className="size-5 text-brand-600" />
                                    Loading page...
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}

function Sidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { url } = usePage<SharedProps>();
    const { can } = useCan();

    return (
        <>
            {/* BACKDROP */}
            <div
                onClick={onClose}
                className={cn(
                    'fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity lg:hidden',
                    open
                        ? 'visible opacity-100'
                        : 'invisible opacity-0',
                )}
                aria-hidden="true"
            />

            {/* SIDEBAR */}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-[min(18rem,85vw)] flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 lg:w-72 lg:translate-x-0 lg:shadow-none',
                    open ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                {/* LOGO */}
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5 sm:px-6">
                    <Link href="/dashboard" onClick={onClose}>
                        <AppLogo />
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close navigation"
                        className="flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* NAVIGATION */}
                <nav className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-3 py-5">
                    {navigation.map((section, index) => {
                        const items = section.items.filter(
                            (item) =>
                                !item.permission || can(item.permission),
                        );

                        if (!items.length) return null;

                        return (
                            <div
                                key={section.label ?? index}
                                className="space-y-1"
                            >
                                {section.label && (
                                    <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                        {section.label}
                                    </p>
                                )}

                                {items.map((item) => {
                                    const active =
                                        url === item.href ||
                                        url.startsWith(`${item.href}/`) ||
                                        url.startsWith(`${item.href}?`);

                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onClose}
                                            className={cn(
                                                'group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                                                active
                                                    ? 'bg-brand-50 text-brand-700'
                                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                                            )}
                                        >
                                            <Icon
                                                size={19}
                                                className={cn(
                                                    'shrink-0',
                                                    active
                                                        ? 'text-brand-600'
                                                        : 'text-slate-400 group-hover:text-slate-600',
                                                )}
                                            />

                                            <span className="flex-1 truncate">
                                                {item.label}
                                            </span>

                                            {active && (
                                                <span className="size-1.5 shrink-0 rounded-full bg-brand-600" />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        );
                    })}
                </nav>

                {/* FOOTER */}
                <div className="shrink-0 border-t border-slate-100 px-5 py-4">
                    <p className="text-xs font-semibold text-slate-500">
                        UMP News
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                        News Management System
                    </p>
                </div>
            </aside>
        </>
    );
}

function UserMenu() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user;

    if (!user) return null;

    const roles = auth?.roles ?? [];

    return (
        <Dropdown
            label="Account menu"
            triggerClassName="flex max-w-[180px] items-center gap-2 rounded-full py-1 pr-1.5 pl-1 transition hover:bg-slate-100 sm:max-w-none sm:gap-2.5 sm:pr-2"
            trigger={
                <>
                    <Avatar name={user.name} size="sm" />

                    <span className="hidden min-w-0 text-left sm:grid">
                        <span className="max-w-32 truncate text-sm font-medium leading-tight text-slate-900">
                            {user.name}
                        </span>
                        <span className="text-xs text-slate-500">
                            {roles[0] ?? 'Member'}
                        </span>
                    </span>

                    <ChevronDown className="hidden size-4 shrink-0 text-slate-400 sm:block" />
                </>
            }
        >
            <div className="px-3 py-2">
                <p className="truncate text-sm font-semibold text-slate-900">
                    {user.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                    {user.email}
                </p>
            </div>

            <DropdownSeparator />

            <DropdownLink href="/profile">
                <UserRound />
                Profile
            </DropdownLink>

            <DropdownButton
                tone="danger"
                onClick={() => router.post('/logout')}
            >
                <LogOut />
                Log out
            </DropdownButton>
        </Dropdown>
    );
}
