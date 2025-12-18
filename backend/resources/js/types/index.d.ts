import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Media {
    id: number;
    filename: string;
    original_filename: string;
    mime_type: string;
    size: number;
    path: string;
    disk: string;
    collection: string | null;
    alt_text: string | null;
    caption: string | null;
    width: number | null;
    height: number | null;
    user_id: number | null;
    url: string;
    thumbnail_url: string;
    formatted_size: string;
    created_at: string;
    updated_at: string;
}
