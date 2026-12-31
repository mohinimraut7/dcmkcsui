import { BarChart3, Building2, CalendarDays, ClipboardCheck, FileText, LayoutGrid, Settings, UserRoundCog, Users } from 'lucide-react';

const OFFICE = ['collector', 'superadmin'];
const ALL = [...OFFICE, 'member'];

export const NAV = [
  { to: '/', key: 'dashboard', icon: LayoutGrid, roles: ALL },
  { to: '/committees', key: 'committees', icon: Users, roles: ALL },
  { to: '/meetings', key: 'meetings', icon: CalendarDays, roles: ALL },
  { to: '/decisions', key: 'decisions', icon: ClipboardCheck, roles: ALL },
  { to: '/documents', key: 'documents', icon: FileText, roles: ALL },
  { to: '/handover', key: 'handover', icon: UserRoundCog, roles: OFFICE },
  { to: '/departments', key: 'departments', icon: Building2, roles: OFFICE },
  { to: '/reports', key: 'reports', icon: BarChart3, roles: OFFICE },
  { to: '/admin', key: 'admin', icon: Settings, roles: OFFICE },
];
export const navFor = (role) => NAV.filter((item) => item.roles.includes(role));
