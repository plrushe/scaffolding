import type { DashboardStatistic, UserRole } from "@/types";
export const dashboardStats: Record<UserRole, DashboardStatistic[]> = {
candidate:[{label:"Active applications",value:"5"},{label:"Saved jobs",value:"12"},{label:"Profile completion",value:"72%"},{label:"Upcoming interviews",value:"2"},{label:"Recommended jobs",value:"18"}],
recruiter:[{label:"Active jobs",value:"14"},{label:"Total applications",value:"236"},{label:"Shortlisted candidates",value:"48"},{label:"Interviews scheduled",value:"19"},{label:"Offers made",value:"8"},{label:"Hires completed",value:"5"}],
agency:[{label:"Total recruiters",value:"12"},{label:"Active recruiters",value:"10"},{label:"Active jobs",value:"67"},{label:"Total applications",value:"1,284"},{label:"Interviews",value:"146"},{label:"Offers",value:"42"},{label:"Successful placements",value:"29"}],
school:[{label:"Active vacancies",value:"7"},{label:"Total applications",value:"93"},{label:"Shortlisted candidates",value:"21"},{label:"Interviews",value:"11"},{label:"Offers",value:"4"},{label:"Positions filled",value:"3"}]
};
