export interface RecruiterProfile { id:string; name:string; email:string; agencyName?:string; bio:string; verified:boolean; }
export interface RecruiterPerformance { recruiterId:string; recruiterName:string; activeJobs:number; applicationsReceived:number; interviewsArranged:number; offersMade:number; placementsCompleted:number; status:"active"|"paused"|"suspended"; }
