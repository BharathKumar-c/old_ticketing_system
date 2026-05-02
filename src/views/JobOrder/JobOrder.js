import React, { Component } from 'react';
import { Card, CardBody, CardHeader } from 'reactstrap';
import axios from 'axios';
import 'react-bootstrap-table/dist/react-bootstrap-table-all.min.css';
import './JobOrder.css';
import { stores } from '../../stores/Stores';
import { message } from 'antd';
// import {NotificationContainer, NotificationManager} from 'react-notifications';
// import 'react-notifications/lib/notifications.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

var ReactBsTable = require('react-bootstrap-table');
var BootstrapTable = ReactBsTable.BootstrapTable;
var TableHeaderColumn = ReactBsTable.TableHeaderColumn;

class JobOrder extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.Dept=[];
    this.SubDept=[];
    this.Complaint=[];
    this.togglePrimary = this.togglePrimary.bind(this);
    this.state = { modal: false, primary: false, visible: false };
  }

  componentDidMount() {   
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
    this.getData();
    // setTimeout(function() {
    //   window.location.reload();
    // }, 300000);

    setInterval(this.getData.bind(this), 300000);
    } 
  }

  getData () {
   axios.get("RIMCHallBooking/JobOrder/GetAllComplaintDetails")
    .then(res => {
      // NotificationManager.info('Info message');
      // NotificationManager.warning("Complaint No is  pending to Acknowledge", "", 1000);
      if(localStorage.getItem("AdminPriority")==='1')
      {
        const Complaint = res.data;
        this.Complaint = Complaint;
        this.setState({Complaint});
        console.log(this.Complaint);
        // console.log(this.Complaint[0].TotalMinutes);

        for(var i=0;i<this.Complaint.length;i++)
        {
          if((this.Complaint[i].Status==="New")&&(this.Complaint[i].TotalMinutes>=5))
          {
            toast.error("Complaint No: "+this.Complaint[i].OrderNo +" is  pending to Acknowledge", {
              position: toast.POSITION.BOTTOM_RIGHT,
            });
          }
        }

      }
      else
      if(localStorage.getItem("AdminPriority")==='0')
      {
        const Comp = res.data;
        this.Comp = Comp;
        this.setState({Comp});
        let filtereddata;
        filtereddata= this.Comp.filter( function (data) {
        return ((data.Dept === localStorage.getItem('Dept'))||(data.OrderDept === localStorage.getItem('Dept')))
      });
      var Complaint=filtereddata;
      this.Complaint=Complaint;
      this.setState({Complaint});
      console.log(this.Complaint);
      for(i=0;i<this.Complaint.length;i++)
      {
        if((this.Complaint[i].Status==="New")&&(this.Complaint[i].TotalMinutes>=5))
        {
          toast.error("Complaint No: "+this.Complaint[i].OrderNo +" is  pending to Acknowledge", {
            position: toast.POSITION.BOTTOM_RIGHT,
          });
        }
       }
      }
      
      this.options = {
        page: 1,  
        sizePerPageList: [ {
          text: '10', value: 10
        } ], 
        sizePerPage: 10,
        pageStartIndex: 1,
        paginationShowsTotal: this.renderShowsTotal,
      };
    });   
  }

  togglePrimary() {
    this.setState({
        primary: !this.state.primary,
    });
}

  renderShowsTotal(start, to, total) {
    return (
      <p style={ { color: "rgb(8, 141, 165)" } }>
        Showing {start} to {to} of {total} entries
      </p>
    );
  }

  columnClassNameFormat(fieldValue, row, rowIdx, colIdx) {
    return row.Status === 'NEW' ? 'p-3 mb-2 bg-primary text-white' : 'text-primary';
  }

  acknowledment(cell, row, enumObject, rowIndex) {
    console.log(row.Dept);
    console.log(localStorage.getItem('Dept'));
    if ((row.Status=== 'New')&&(row.Dept === localStorage.getItem('Dept')))
    return (
        <span className="badge badge-primary" onClick={() =>this.EditJobOrder(cell, row, rowIndex)} style={{fontSize:"100%"}}>New</span>
    )
    else
    if ((row.Status=== 'New')&&(row.Dept !== localStorage.getItem('Dept')))
    return (
        <span className="badge badge-primary" style={{fontSize:"100%"}}>New</span>
    )
    else
    if ((row.Status=== 'Acknowledged')&&(row.Dept === localStorage.getItem('Dept')))
    return (
      <span className="badge badge-warning" onClick={() =>this.EditJobOrder_for_Acknowledged(cell, row, rowIndex)} style={{fontSize:"100%"}}>Acknowledged</span>
    )
    else
    if ((row.Status=== 'Acknowledged')&&(row.Dept !== localStorage.getItem('Dept')))
    return (
      <span className="badge badge-warning" style={{fontSize:"100%"}}>Acknowledged</span>
    )
    else
      if ((row.Status=== 'Pending')&&(row.Dept === localStorage.getItem('Dept')))
      return (
        <span className="badge badge-danger" onClick={() =>this.EditJobOrder_for_Complete(cell, row, rowIndex)} style={{fontSize:"100%"}}>Pending</span>
    )
    else
    if ((row.Status=== 'Pending')&&(row.Dept !== localStorage.getItem('Dept')))
    return (
      <span className="badge badge-danger" style={{fontSize:"100%"}}>Pending</span>
  )
    else
      if ((row.Status=== 'Completed')&&(row.OrderDept === localStorage.getItem('Dept')))
      return (
        <span className="badge badge-success" onClick={() =>this.EditJobOrder_for_Close(cell, row, rowIndex)} style={{fontSize:"100%"}}>Completed</span>
    )
    else
    if ((row.Status=== 'Completed')&&(localStorage.getItem('Dept')==='ADMIN'))
    return (
      <span className="badge badge-success" style={{fontSize:"100%"}}>Completed</span>
  )
    if ((row.Status=== 'Completed')&&(row.Dept === localStorage.getItem('Dept')))
      return (
        <span className="badge badge-success" onClick={this.OpenModel.bind(this)} style={{fontSize:"100%"}}>Completed</span>
    )
    else
      if (row.Status=== 'Closed')
      return (
        <span className="badge badge-dark" style={{fontSize:"100%",backgroundColor:"pink",color:"black"}}>Closed</span>
    )
    else
      if (row.Status=== 'Cancel')
      return (
        <span className="badge badge-dark" style={{fontSize:"100%",backgroundColor:"grey"}} ><label >Canceled</label></span>
    )
  }


  GetPriority(cell, row, enumObject, rowIndex) {
    // console.log(row);
    if (row.Priority=== 'Urgent')
    return (
        <span className="badge badge-primary" style={{fontSize:"100%",backgroundColor:"red"}}>Urgent</span>
    )
    else
    if (row.Priority=== 'Normal')
    return (
        <span className="badge badge-Light" style={{fontSize:"100%"}}>Normal</span>
    )    
  }

  EditJobOrder(cell,data,rowIndex)
  {
    console.log(data);
    localStorage.setItem('OrderNo',data.OrderNo);
    stores.JobOrder.department=data.Dept;
    stores.JobOrder.subDept=data.SubDept;
    stores.JobOrder.complaint=data.Complaint;
    stores.JobOrder.orderNo=data.OrderNo;
    stores.JobOrder.orderDate=data.OrderDate;
    stores.JobOrder.orderBy=data.OrderBy;
    stores.JobOrder.status=data.Status;
    stores.JobOrder.AcknowledgeBy=data.AcknowledgeBy;
    stores.JobOrder.workstatus=data.WorkStatus;
    stores.JobOrder.AllottedBy=data.AllottedBy;
    stores.JobOrder.CompletedBy=data.CompletedBy;
    // this.navigateRoute('/joborderupdation');
    this.navigateRoute('/JobOrder_New');
  }

  EditJobOrder_for_Acknowledged(cell,data,rowIndex)
  {
    console.log(data);
    localStorage.setItem('OrderNo',data.OrderNo);
    stores.JobOrder.department=data.Dept;
    stores.JobOrder.subDept=data.SubDept;
    stores.JobOrder.complaint=data.Complaint;
    stores.JobOrder.orderNo=data.OrderNo;
    stores.JobOrder.orderDate=data.OrderDate;
    stores.JobOrder.orderBy=data.OrderBy;
    stores.JobOrder.status=data.Status;
    stores.JobOrder.AcknowledgeBy=data.AcknowledgeBy;
    stores.JobOrder.workstatus=data.WorkStatus;
    stores.JobOrder.AllottedBy=data.AllottedBy;
    stores.JobOrder.CompletedBy=data.CompletedBy;
    // this.navigateRoute('/joborderupdation');
    this.navigateRoute('/JobOrder_Acknowledge');
  }

  EditJobOrder_for_Complete(cell,data,rowIndex)
  {
    console.log(data);
    localStorage.setItem('OrderNo',data.OrderNo);
    stores.JobOrder.department=data.Dept;
    stores.JobOrder.subDept=data.SubDept;
    stores.JobOrder.complaint=data.Complaint;
    stores.JobOrder.orderNo=data.OrderNo;
    stores.JobOrder.orderDate=data.OrderDate;
    stores.JobOrder.orderBy=data.OrderBy;
    stores.JobOrder.status=data.Status;
    stores.JobOrder.AcknowledgeBy=data.AcknowledgeBy;
    stores.JobOrder.workstatus=data.WorkStatus;
    stores.JobOrder.AllottedBy=data.AllottedBy;
    stores.JobOrder.CompletedBy=data.CompletedBy;
    // this.navigateRoute('/joborderupdation');
    this.navigateRoute('/JobOrder_Complete');
  }

  EditJobOrder_for_Close(cell,data,rowIndex)
  {
    console.log(data);
    localStorage.setItem('OrderNo',data.OrderNo);
    stores.JobOrder.department=data.Dept;
    stores.JobOrder.subDept=data.SubDept;
    stores.JobOrder.complaint=data.Complaint;
    stores.JobOrder.orderNo=data.OrderNo;
    stores.JobOrder.orderDate=data.OrderDate;
    stores.JobOrder.orderBy=data.OrderBy;
    stores.JobOrder.status=data.Status;
    stores.JobOrder.AcknowledgeBy=data.AcknowledgeBy;
    stores.JobOrder.workstatus=data.WorkStatus;
    stores.JobOrder.AllottedBy=data.AllottedBy;
    stores.JobOrder.CompletedBy=data.CompletedBy;
    this.navigateRoute('/JobOrder_Close');
    // this.navigateRoute('/JobOrder_New');
  }

  OpenModel()
  {
    message.success("You are not authorized");
  }
navigateTojobordercreation()
{
  
  this.navigateRoute('/jobordercreation');
  window.location.reload();
}

getPendingStatus(cell, row, enumObject, rowIndex) {
if(row.CompletedBy!=='')   
  return (
    <div></div>
  )
  else
  if(row.CompletedBy==='')   
  return (
    <div>{row.PendingReason}</div>
  )
}

getETCTimeStatus(cell, row, enumObject, rowIndex) {
  if(row.CompletedBy!=='')   
    return (
      <div></div>
    )
    else
    if(row.CompletedBy==='')
    return (
      <div>{row.ETCTime}</div>
    )
  }

  getPendingBy(cell, row, enumObject, rowIndex) {
    if(row.CompletedBy!=='')   
      return (
        <div></div>
      )
      else
      if(row.CompletedBy==='')   
      return (
        <div>{row.PendingBy}</div>
      )
  }
  getPendingDate(cell, row, enumObject, rowIndex) {
    if(row.CompletedBy!=='')   
      return (
        <div></div>
      )
      else
      if(row.CompletedBy==='')   
      return (
        <div>{row.PendingDate}</div>
      )
  }

navigateRoute = (url) => {
  this.history.push(url);
  };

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
            <i className="fa fa-file-text-o"></i> Job Order Details
          </CardHeader>
          <CardBody>

          {/* <div> */}
            <div className="col-12" style={{textAlign:"right",marginLeft:"20px",marginBottom:"20px"}}>
            <a href="#/jobordercreation">
              <button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} onClick={this.navigateTojobordercreation.bind(this)} >Add Complaint</button>
            </a>&nbsp;&nbsp;
            <a href="#/report"><button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} >Complaint Report</button></a>&nbsp;&nbsp;    
            </div>
          
          <BootstrapTable data={this.Complaint} pagination options={ this.options } renderShowsTotal tableStyle={{width:"100%",overflowX: 'scroll'}} headerStyle={{backgroundColor:"rgb(8, 141, 165)",color:"white",width:'3500px'}} bodyStyle={{width:'3500px'}} trClassName={this.trClassFormat} >
          {/* <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'3%'} isKey dataField='SNo' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} >S.No</TableHeaderColumn> */}
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'4%'} dataField='OrderNo' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Order No" } }>Order No</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} isKey dataField='button' dataFormat={this.acknowledment.bind(this)} tdStyle={{textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Status" } }>Status</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='button' dataFormat={this.GetPriority.bind(this)} tdStyle={{textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Status" } }>Priority</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='OrderDept' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Order No" } }>Order Dept</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='OrderBy' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Order Dept" } }>Order By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='OrderDate' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Order Date" } }>Order Date</TableHeaderColumn>          
          {/* {(localStorage.getItem('Dept')==='CALL CENTER') ?
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='RequestedDept' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Requested Dept" } }>Requested Dept</TableHeaderColumn>
          : null} */}
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='Dept' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"To Dept" } }>To Department</TableHeaderColumn>
          {/* <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='SubDept' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Sub Department" } }>Sub Department</TableHeaderColumn> */}
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='ComplaintType' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Complaint Type" } }>Complaint Type</TableHeaderColumn>          
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'8%'} dataField='Complaint' tdStyle={{ whiteSpace: 'normal'}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Remarks" } }>Remarks</TableHeaderColumn>          
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='MobileNo' tdStyle={{ whiteSpace: 'normal'}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Mobile No" } }>Mobile No</TableHeaderColumn>          
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'6%'} dataField='AcknowledgeBy' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Acknowledge By" } }>Acknowledge By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'6%'} dataField='AcknowledgeDate' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Acknowledge Date" } }>Acknowledge Date</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'6%'} dataField='AllottedBy' tdStyle={{ whiteSpace: 'normal'}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Allotted By" } }>Allotted By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='WorkStatus' tdStyle={{ whiteSpace: 'normal'}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Work Status" } }>Work Status</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='button' dataFormat={this.getPendingStatus.bind(this)} tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Pending Reason" } }>Pending Reason</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='button' dataFormat={this.getETCTimeStatus.bind(this)} tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"ETC Time" } }>ETC Time</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='button' dataFormat={this.getPendingBy.bind(this)} tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Pending By" } }>Pending By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='button' dataFormat={this.getPendingDate.bind(this)} tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Pending Date" } }>Pending Date</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='CompletedBy' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Completed By" } }>Completed By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='CompletedDate' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Completed Date" } }>Completed Date</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='ClosedBy' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Closed By" } }>Closed By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='ClosedDate' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Closed Date" } }>Closed Date</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='CanceledBy' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Canceled By" } }>Canceled By</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='CanceledDate' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Canceled Date" } }>Canceled Date</TableHeaderColumn>
          <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'5%'} dataField='CanceledReason' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Canceled Reason" } }>Canceled Reason</TableHeaderColumn>
          {/* <TableHeaderColumn thStyle={{textAlign:"center"}} width={'10%'} dataField='Status' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} filter={ { type: 'TextFilter', delay: 500, placeholder:"Status" } } columnClassName={ this.columnClassNameFormat }>Status</TableHeaderColumn> */}
          </BootstrapTable>
          <div className="row">
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-primary text-white">Complaint Registered</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-warning text-dark">Complaint Acknowledged</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-danger text-white">Complaint Pending</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-success text-dark" >Complaint Completed</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 text-dark" style={{backgroundColor:"pink"}}>User Department Complaint Closed</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 text-white" style={{backgroundColor:"grey"}}>Complaint Canceled</div>
            </div>
            </div>
            <div className="col-2"></div>
          <div>
          </div>
          {/* </div> */}
          {/* <NotificationContainer style={{marginTop:"200px"}}/> */}
          <ToastContainer />
          </CardBody>
        </Card>
      </div>
    );
  }
}

export default JobOrder;
