"use client";

import React from "react";
import {
  Phone,
  MessageSquare,
  Check,
  Star,
  Shield,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  Award,
  Leaf,
  Building,
  Home,
  Briefcase,
  Droplets,
  Trash2,
  Calendar,
  Mail,
  AlertCircle,
  RefreshCw,
  Layers,
  ThumbsUp,
  Users,
  ExternalLink,
  CheckCircle,
  CheckCircle2,
  Info,
  Send,
  Search,
  Filter,
  ShieldCheck,
  HeartHandshake,
  Zap,
  Sliders,
  DollarSign,
  Calculator,
  Copy,
  type LucideIcon,
} from "lucide-react";

export {
  Phone,
  MessageSquare,
  Check,
  Star,
  Shield,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  Award,
  Leaf,
  Building,
  Home,
  Briefcase,
  Droplets,
  Trash2,
  Calendar,
  Mail,
  AlertCircle,
  RefreshCw,
  Layers,
  ThumbsUp,
  Users,
  ExternalLink,
  CheckCircle,
  CheckCircle2,
  Info,
  Send,
  Search,
  Filter,
  ShieldCheck,
  HeartHandshake,
  Zap,
  Sliders,
  DollarSign,
  Calculator,
  Copy,
};

export const serviceIconMap: Record<string, LucideIcon> = {
  Home,
  Building,
  Sparkles,
  Briefcase,
  Layers,
  Trash2,
  Shield,
  Droplets,
  Zap,
};

export function getServiceIcon(iconName: string): LucideIcon {
  return serviceIconMap[iconName] || Sparkles;
}

export function ServiceIcon({
  iconName,
  className = "w-6 h-6",
}: {
  iconName: string;
  className?: string;
}) {
  const Icon = serviceIconMap[iconName] || Sparkles;
  return <Icon className={className} />;
}
