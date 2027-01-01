import type { Ticket } from "../types/tickets";

export const mockTickets: Ticket[] = [
  {
    id: "TK-001",
    subject: "Unable to access Microsoft Teams",
    description: "User receives an authentication error when attempting to sign in.",
    category: "Authentication",
    priority: "High",
    status: "Open",
    createdAt: "2026-12-30T09:15:00-03:30",
  },
  {
    id: "TK-002",
    subject: "Password reset request",
    description: "User forgot their password and cannot access their account.",
    category: "Account Access",
    priority: "Medium",
    status: "In Progress",
    createdAt: "2026-12-30T10:30:00-03:30",
  },
  {
    id: "TK-003",
    subject: "Course materials not loading",
    description: "Course content fails to render after the user signs in.",
    category: "Web Application",
    priority: "High",
    status: "Open",
    createdAt: "2026-12-30T11:45:00-03:30",
  },
  {
    id: "TK-004",
    subject: "Email account configuration",
    description: "User requires assistance configuring their email account.",
    category: "Email",
    priority: "Low",
    status: "Resolved",
    createdAt: "2026-12-30T12:00:00-03:30",
  },
  {
    id: "TK-005",
    subject: "Website registration error",
    description: "Multiple users are unable to submit the registration form.",
    category: "Web Application",
    priority: "Critical",
    status: "In Progress",
    createdAt: "2026-12-30T13:20:00-03:30",
  },
];