import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Input } from 'reactstrap';
import { stores } from '../../stores/Stores';
import axios from 'axios';
import { message } from 'antd';
// import moment from 'moment';

class JobOrderCreation extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.Dept=[];
    this.SubDept=[];
    this.EmpName=[];
    this.Complaint=[];
    this.state = {
      dept:"",deptError:null,
      subDept:"",subDeptError:null,
      complaint:"",complaintError:null,
      TechnicianDescError:null,AllottedByError:null,ComplaintStatusError:null,PendingReasonError:null,ETCError:null,CancelError:null
    }
  }

  componentDidMount() {
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
      axios.post("RIMCHallBooking/JobOrder/GetTechnicianDetails",{"Dept":localStorage.getItem("Dept")})
      .then(res => {
        console.log(res.data);
        const EmpName = res.data;
        this.EmpName=EmpName;
        this.setState({EmpName});
    });  
    }
  }

  handlevalidation()
  {
    let formIsValid = false;

    if ((stores.JobOrder.pending===undefined)||(stores.JobOrder.pending===""))
    {
      formIsValid=false;            
      this.setState({ PendingReasonError: (<small className="text-danger">Pending Reason Required!</small>) })
    }
    else
    {
      this.setState({ PendingReasonError: null });
      formIsValid=true;
    }  
    if ((stores.JobOrder.etctime===undefined)||(stores.JobOrder.etctime===""))
    {
      formIsValid=false;            
      this.setState({ ETCError: (<small className="text-danger">ETC Required!</small>) })
    }
    else
    {
      this.setState({ ETCError: null });
      formIsValid=true;
    }
    return formIsValid; 
  }

  handlevalidation_Cancel()
  {
    let formIsValid = false;
    if ((stores.JobOrder.cancel===undefined)||(stores.JobOrder.cancel===""))
    {
      formIsValid=false;            
      this.setState({ CancelError: (<small className="text-danger">Cancellation Reason Required!</small>) })
    }
    else
    {
      this.setState({ CancelError: null });
      formIsValid=true;
    }  
    return formIsValid; 
  }

  handleChange(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    console.log(stores.JobOrder);
  }

  navigateRoute = (url) => {
    this.history.push(url);
    };

  handleSubmit(e){
    e.preventDefault();
    console.log(stores.JobOrder.cancel);
    if(stores.JobOrder.cancel===undefined)
    stores.JobOrder.cancel="";
    // if(this.handlevalidation()===true)
    // {
    if(stores.JobOrder.complaintstatus === 'Pending')
    {
      if(this.handlevalidation()===true)
      {
        axios.post("RIMCHallBooking/JobOrder/UpdateComplaintDetails",
        {
        "OrderNo":stores.JobOrder.orderNo,"OrderDate":stores.JobOrder.orderDate,"AcknowledgeBy":localStorage.getItem('Username'),
        "WorkStatus":stores.JobOrder.workstatus,"AllottedBy":stores.JobOrder.AllottedBy,
        "ComplaintStatus":stores.JobOrder.complaintstatus,"CompletedBy":localStorage.getItem('Username'),"PendingBy":localStorage.getItem('Username'),"Status":stores.JobOrder.status,
        "ClosedBy":localStorage.getItem('Username'),"CanceledBy":localStorage.getItem('Username'),"PendingReason":stores.JobOrder.pending,"ETCTime":stores.JobOrder.etctime,
        "CanceledReason":stores.JobOrder.cancel})
        .then(res => {
          console.log(res.data);
            if(res.data.ReturnStatus===2)
            {
              message.success(res.data.ReturnMessage);
              console.log('DeptMobileNo',res.data.DeptMobileNo);
              if ((res.data.DeptMobileNo!=='')||(res.data.DeptMobileNo!==undefined))
              {
                this.message="Your Complaint has been closed";
                this.phoneno=res.data.DeptMobileNo;
                axios.get("https://alerts.qikberry.com/api/v2/sms/send?access_token=f61f0a429797f88328690649ed72cfb3&message="+this.message+"&sender=RELAIN&to="+this.phoneno+"&service=T")
                .then(res => {
                console.log(res);
              });
              }
              stores.JobOrder={};
              this.navigateRoute('/joborder');   
            }
        });
      }
    }
    else
    if(stores.JobOrder.complaintstatus === 'Cancel')
    {
      if(this.handlevalidation_Cancel()===true)
      {
        axios.post("RIMCHallBooking/JobOrder/UpdateComplaintDetails",
        {
        "OrderNo":stores.JobOrder.orderNo,"OrderDate":stores.JobOrder.orderDate,"AcknowledgeBy":localStorage.getItem('Username'),
        "WorkStatus":stores.JobOrder.workstatus,"AllottedBy":stores.JobOrder.AllottedBy,
        "ComplaintStatus":stores.JobOrder.complaintstatus,"CompletedBy":localStorage.getItem('Username'),"PendingBy":localStorage.getItem('Username'),"Status":stores.JobOrder.status,
        "ClosedBy":localStorage.getItem('Username'),"CanceledBy":localStorage.getItem('Username'),"PendingReason":stores.JobOrder.pending,"ETCTime":stores.JobOrder.etctime,
        "CanceledReason":stores.JobOrder.cancel})
        .then(res => {
          console.log(res.data);
            if(res.data.ReturnStatus===2)
            {
              message.success(res.data.ReturnMessage);
              console.log('DeptMobileNo',res.data.DeptMobileNo);
              if ((res.data.DeptMobileNo!=='')||(res.data.DeptMobileNo!==undefined))
              {
                this.message="Your Complaint has been closed";
                this.phoneno=res.data.DeptMobileNo;
                axios.get("https://alerts.qikberry.com/api/v2/sms/send?access_token=f61f0a429797f88328690649ed72cfb3&message="+this.message+"&sender=RELAIN&to="+this.phoneno+"&service=T")
                .then(res => {
                console.log(res);
              });
              }
              stores.JobOrder={};
              this.navigateRoute('/joborder');   
            }
        });
      }
    }
    else
    {
      axios.post("RIMCHallBooking/JobOrder/UpdateComplaintDetails",
      {
      "OrderNo":stores.JobOrder.orderNo,"OrderDate":stores.JobOrder.orderDate,"AcknowledgeBy":localStorage.getItem('Username'),
      "WorkStatus":stores.JobOrder.workstatus,"AllottedBy":stores.JobOrder.AllottedBy,
      "ComplaintStatus":stores.JobOrder.complaintstatus,"CompletedBy":localStorage.getItem('Username'),"PendingBy":localStorage.getItem('Username'),"Status":stores.JobOrder.status,
      "ClosedBy":localStorage.getItem('Username'),"CanceledBy":localStorage.getItem('Username'),
      "CanceledReason":stores.JobOrder.cancel})
      .then(res => {
        console.log(res.data);
          if(res.data.ReturnStatus===2)
          {
            message.success(res.data.ReturnMessage);
            console.log('DeptMobileNo',res.data.DeptMobileNo);
            if ((res.data.DeptMobileNo!=='')||(res.data.DeptMobileNo!==undefined))
            {
              this.message="Your Complaint has been closed";
              this.phoneno=res.data.DeptMobileNo;
              axios.get("https://alerts.qikberry.com/api/v2/sms/send?access_token=f61f0a429797f88328690649ed72cfb3&message="+this.message+"&sender=RELAIN&to="+this.phoneno+"&service=T")
              .then(res => {
              console.log(res);
            });
            }
            stores.JobOrder={};
            this.navigateRoute('/joborder');   
          }
      });
    }
      
    // }    
  }


  render() {
    message.config({
      top: 75,
      duration: 3,
      maxCount: 3,
    });
    return (
      <div className="animated fadeIn">
        <Card>
          <CardHeader>
            <i className="fa fa-file-text-o"></i> Job Order Updatation
          </CardHeader>
          <CardBody>

          <div className="row">
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Order No:</label>
          </div>
          <div className="col-3">
          <Input type="text" value={stores.JobOrder.orderNo} readOnly/>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Order Date:</label>
                                
          </div>
          <div className="col-3">
          <Input type="text" value={stores.JobOrder.orderDate} readOnly/>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Department:</label>
          </div>
          <div className="col-3">
          <Input type="text" name="dept" id="dept" rows="2" value={stores.JobOrder.department} readOnly/>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Sub Department:</label>
                                
          </div>
          <div className="col-3">
          <Input type="text" name="subDept" id="subDept" rows="2" value={stores.JobOrder.subDept} readOnly/>
          </div>
          </div>
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>User Complaints:</label>
          </div>
          <div className="col-8">
          <Input type="textarea" name="complaint" id="complaint" rows="2" value={stores.JobOrder.complaint} readOnly/>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Technician Description:</label>
          </div>
          <div className="col-8">
          <Input type="textarea" name="workstatus" id="workstatus" rows="2" placeholder="Complaint Status Description Details..." onChange={(e) => this.handleChange("workstatus",e)} value={stores.JobOrder.workstatus} required/>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          
         
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Allotted By:</label>
          </div>
          <div className="col-3">
          {((stores.JobOrder.status === 'New')) ? 
          // <Input type="text" name="AllottedBy" id="AllottedBy" placeholder="Allotted Person" onChange={(e) => this.handleChange("AllottedBy",e)} value={stores.JobOrder.AllottedBy} autoComplete="off" required/>
          <select className="form-control" name="AllottedBy" id="AllottedBy" onChange={(e) => this.handleChange("AllottedBy",e)} value={stores.JobOrder.AllottedBy} required>
          <option value=''> Select Allotted Person</option>
          {this.EmpName.map(data =>  
          <option key={data.EmpName} value={data.EmpName}>{data.EmpName}</option>  
          )}
        </select>
          :null}
          {((stores.JobOrder.status !== 'New')) ?
          <Input type="text" name="AllottedBy" id="AllottedBy" placeholder="Allotted Person" value={stores.JobOrder.AllottedBy} readOnly/>
          :null}
          </div>

          <div className="col-2" style={{textAlign: "right"}}>
          <label>Complaint Status:</label>
                                
          </div>
          {((stores.JobOrder.status === 'New')) ?
          <div className="col-3">
          <select className="form-control" name="complaintstatus" id="complaintstatus" onChange={(e) => this.handleChange("complaintstatus",e)} value={stores.JobOrder.complaintstatus} required>
            <option value=''> Select Complaint Status</option>
            <option value='Acknowledged'>Acknowledged</option>
            <option value='Cancel'>Cancel</option>  
          </select>
          </div>
           :null}
          {((stores.JobOrder.status === 'Acknowledged')) ?
          <div className="col-3">
          <select className="form-control" name="complaintstatus" id="complaintstatus" onChange={(e) => this.handleChange("complaintstatus",e)} value={stores.JobOrder.complaintstatus} required>
            <option value=''> Select Complaint Status</option>
            <option value='Pending'>Pending</option>
            <option value='Completed'>Completed</option>
            <option value='Cancel'>Cancel</option>    
          </select>
          </div>
           :null}
           {((stores.JobOrder.status === 'Pending')) ?
          <div className="col-3">
          <select className="form-control" name="complaintstatus" id="complaintstatus" onChange={(e) => this.handleChange("complaintstatus",e)} value={stores.JobOrder.complaintstatus} required>
            <option value=''> Select Complaint Status</option>
            <option value='Completed'>Completed</option>
            <option value='Cancel'>Cancel</option>  
          </select>
          </div>
           :null}
           {((stores.JobOrder.status === 'Completed')) ?
          <div className="col-3">
          <select className="form-control" name="complaintstatus" id="complaintstatus" onChange={(e) => this.handleChange("complaintstatus",e)} value={stores.JobOrder.complaintstatus} required>
            <option value=''> Select Complaint Status</option>
            <option value='Closed'>Closed</option>
          </select>
          </div>
           :null}
          </div>

          {((stores.JobOrder.complaintstatus === 'Pending')) ?
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Reason for Pending:</label>  
          </div>
          <div className="col-3">
          <Input type="text" name="pending" id="pending" rows="2" onChange={(e) => this.handleChange("pending",e)} value={stores.JobOrder.pending} placeholder="Pending Reason"/>
          {this.state.PendingReasonError}
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Estimated Time to Complete(ETC):</label>
          </div>
          <div className="col-3">
          <Input type="text" name="etctime" id="etctime" rows="2" onChange={(e) => this.handleChange("etctime",e)} value={stores.JobOrder.etctime} placeholder="Estimated Time to Complete"/>
          {this.state.ETCError}
          </div>
          </div>
           :null}

          {((stores.JobOrder.complaintstatus === 'Cancel')) ?
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          <div className="col-3">
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Reason for Cancellation:</label>
                                
          </div>
          <div className="col-3">
          <Input type="text" name="cancel" id="cancel" rows="2" onChange={(e) => this.handleChange("cancel",e)} value={stores.JobOrder.cancel} placeholder="Cancellation Reason"/>
          {this.state.CancelError}
          </div>
          </div>
           :null}
          <div className="row" style={{marginTop:"20px"}}>
         
          {/* <div className="col-2" style={{textAlign: "right"}}>
          {((stores.JobOrder.status === 'Pending')) ?
          <label>Completed By:</label>
          :null}
          </div> */}
          {/* <div className="col-3">
          {((stores.JobOrder.status === 'Pending')) ?
          <Input type="text" name="CompletedBy" id="CompletedBy" placeholder="Completed By" onChange={(e) => this.handleChange("CompletedBy",e)} value={stores.JobOrder.CompletedBy} required/>
          :null}
          </div> */}
          
          {/* <div className="col-2" style={{textAlign: "right"}}>
          {((stores.JobOrder.status === 'Completed')) ?
          <label>Closed By:</label>
          :null}                    
          </div> */}
          {/* <div className="col-3">
          {((stores.JobOrder.status === 'Completed')) ?
          <Input type="text" name="ClosedBy" id="ClosedBy" placeholder="Closed By" onChange={(e) => this.handleChange("ClosedBy",e)} value={stores.JobOrder.ClosedBy} required/>
          :null}
          </div> */}
          </div>
         

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          <div className="col-4">
          <center>
              <button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} onClick={this.handleSubmit.bind(this)}>Update</button>&nbsp;&nbsp;
              <a href="#/joborder"><button type="cancel" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}}>Cancel</button></a>
          </center>
          </div>
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          </div>

          </CardBody>
        </Card>
      </div>
    );
  }
}

export default JobOrderCreation;
