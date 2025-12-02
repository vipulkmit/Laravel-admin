import { NavItem } from "@/types";

export type User = {
  id: number;
  name: string;
  company: string;
  profileImageUrl:string | null;
  role: string;
  verified: boolean;
  status: string;
};
export const users: User[] = [
  {
    id: 1,
    name: "Candice Schiner",
    company: "Dell",
    profileImageUrl:null,
    role: "Frontend Developer",
    verified: false,
    status: "Active",
  },
  {
    id: 2,
    name: "John Doe",
    company: "TechCorp",
    profileImageUrl:null,
    role: "Backend Developer",
    verified: true,
    status: "Active",
  },
  {
    id: 3,
    name: "Alice Johnson",
    company: "WebTech",
    role: "UI Designer",
    profileImageUrl:null,
    verified: true,
    status: "Active",
  },
  {
    id: 4,
    name: "David Smith",
    company: "Innovate Inc.",
    role: "Fullstack Developer",
    verified: false,
    profileImageUrl:null,
    status: "Inactive",
  },
  {
    id: 5,
    name: "Emma Wilson",
    company: "TechGuru",
    role: "Product Manager",
    verified: true,
    status: "Active",
    profileImageUrl:null,
  },
  {
    id: 6,
    name: "James Brown",
    company: "CodeGenius",
    role: "QA Engineer",
    verified: false,
    profileImageUrl:null,
    status: "Active",
  },
  {
    id: 7,
    name: "Laura White",
    company: "SoftWorks",
    role: "UX Designer",
    verified: true,
    profileImageUrl:null,
    status: "Active",
  },
  {
    id: 8,
    name: "Michael Lee",
    company: "DevCraft",
    role: "DevOps Engineer",
    verified: false,
    status: "Active",
    profileImageUrl:null,
  },
  {
    id: 9,
    name: "Olivia Green",
    company: "WebSolutions",
    role: "Frontend Developer",
    verified: true,
    status: "Active",
    profileImageUrl:null,
  },
  {
    id: 10,
    name: "Robert Taylor",
    company: "DataTech",
    role: "Data Analyst",
    verified: false,
    status: "Active",
    profileImageUrl:null,
  },
];

export const navItems: NavItem[] = [
  {
    title: "Users",
    href: "/dashboard/user",
    icon: "user",
    label: "user",
  },
  {
    title: "Route",
    href: "/dashboard/route",
    icon: "kanban",
    label: "Route",
  },
  {
    title: "Category",
    href: "/dashboard/category",
    icon: "tag",
    label: "Category",
  },
  {
    title: "Type",
    href: "/dashboard/type",
    icon: "type",
    label: "Type",
  },
  {
    title: "Feedback",
    href: "/dashboard/feedback",
    icon: "help",
    label: "Feedback",
  },
  {
    title: "Reported Posts",
    href: "/dashboard/reportedposts",
    icon: "flag",
    label: "reportedposts",
  },
  {
    title: "Terms & Conditions",
    href: "/dashboard/termsandcondition",
    icon: "page",
    label: "TermsandConditions",
  },
  {
    title: "Privacy Policy",
    href: "/dashboard/privacypolicy",
    icon: "termsconditions",
    label: "PrivacyPolicy",
  },
  {
    title: "Route Manager",
    href: "/dashboard/routemanager",
    icon: "MapPinned",
    label: "RouteManager",
  },
  {
    title: "Airlines",
    href: "/dashboard/airlines",
    icon: "Plane",
    label: "Airlines",
  },
  {
    title: "Credits",
    href: "/dashboard/credits",
    icon: "help",
    label: "Credits",
  },
  {
    title: "Logout",
    // href: "/",
    icon: "login",
    label: "login",
  },
];
