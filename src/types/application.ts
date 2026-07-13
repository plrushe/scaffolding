export type ApplicationStatus = "submitted"|"viewed"|"shortlisted"|"interview"|"offer"|"hired"|"rejected"|"withdrawn";
export interface Application { id:string; candidateId:string; candidateName:string; jobId:string; jobTitle:string; status:ApplicationStatus; appliedAt:string; stage?:string; }
