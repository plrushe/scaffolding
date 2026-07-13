import type { RecruiterPerformance, RecruiterProfile } from "@/types";
export const mockRecruiters: RecruiterProfile[] = [{id:"r1",name:"Priya Nair",email:"priya@example.com",agencyName:"Global Classrooms Agency",bio:"Places qualified ESL teachers across Asia and the Middle East.",verified:true}];
export const mockRecruiterPerformance: RecruiterPerformance[] = [
{recruiterId:"r1",recruiterName:"Priya Nair",activeJobs:9,applicationsReceived:144,interviewsArranged:31,offersMade:12,placementsCompleted:8,status:"active"},
{recruiterId:"r2",recruiterName:"Daniel Kim",activeJobs:6,applicationsReceived:88,interviewsArranged:22,offersMade:7,placementsCompleted:5,status:"active"}
];
