import type { UserRole } from "@/types";
export interface NavItem { label:string; href:string; }
export const publicNav: NavItem[] = [{label:"Find Jobs",href:"/jobs"},{label:"For Teachers",href:"/candidate/dashboard"},{label:"For Employers",href:"/recruiter/dashboard"},{label:"About",href:"/about"},{label:"Sign In",href:"/auth/candidate/sign-in"}];
export const portalNavigation: Record<UserRole, NavItem[]> = {
 candidate:["dashboard","profile","applications","saved-jobs","documents","settings"].map(s=>({label:s==="saved-jobs"?"Saved Jobs":s[0].toUpperCase()+s.slice(1),href:`/candidate/${s}`})),
 recruiter:["dashboard","jobs","jobs/new","applications","candidates","profile","settings"].map(s=>({label:s==="jobs/new"?"Create Job":s[0].toUpperCase()+s.slice(1),href:`/recruiter/${s}`})),
 agency:["dashboard","recruiters","jobs","applications","analytics","profile","settings"].map(s=>({label:s[0].toUpperCase()+s.slice(1),href:`/agency/${s}`})),
 school:["dashboard","jobs","jobs/new","applications","candidates","profile","settings"].map(s=>({label:s==="jobs/new"?"Create Job":s[0].toUpperCase()+s.slice(1),href:`/school/${s}`})),
};
