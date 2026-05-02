class JobOrder {
    setQuestion = (job) => {
        this.orderNo                            =   job.orderNo;
        this.Priority                            =   job.Priority;
        this.orderDate                          =   job.orderDate;
        this.orderBy                            =   job.orderBy;
        this.dept                               =   job.dept;
        this.subDept                            =   job.subDept;
        this.complaint                          =   job.complaint;
        this.status                             =   job.status;
        this.AcknowledgeBy                      =   job.AcknowledgeBy;
        this.AcknowledgeDate                    =   job.AcknowledgeDate;
        this.AllottedBy                         =   job.AllottedBy;
        this.WorkStatus                         =   job.WorkStatus;
        this.CompletedBy                        =   job.CompletedBy;
        this.CompletedDate                      =   job.CompletedDate;
        this.ClosedBy                           =   job.ClosedBy;
        this.ClosedDate                         =   job.ClosedDate;
        this.EmpName                            =   job.EmpName;
        this.username                           =   job.username;
        this.password                           =   job.password;
        this.complainttype                      =   job.complainttype;
        this.remarks                            =   job.remarks;
        this.mobileno                           =   job.mobileno;
        this.startdate                          =   job.startdate;
        this.enddate                            =   job.enddate;
        this.requestedward                      =   job.requestedward;
        this.newpassword                        =   job.newpassword;
        this.reenterpassword                    =   job.reenterpassword;
        this.AdminPriority                      =   job.AdminPriority;
        this.SNo                                =   job.SNo;
        this.ComplaintTypeID                    =   job.ComplaintTypeID;
        this.cancel                             =   job.cancel;
        return this;
    }
}

export {JobOrder};