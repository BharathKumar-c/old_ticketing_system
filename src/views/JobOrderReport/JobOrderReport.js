import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Table, Row, Col } from 'reactstrap';
import axios from 'axios';
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
import 'react-bootstrap-table/dist/react-bootstrap-table-all.min.css';
import { DatePicker } from 'antd';
import 'antd/dist/antd.css';
import moment from 'moment';
import { stores } from '../../stores/Stores';
import { message } from 'antd';
// import { number } from 'prop-types';


class JobOrder extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.Complaint=[];
    this.ToDept=[];
    this.FromDate="";
    this.ToDate="";
  }

  onChangeFromDate(date, dateString) {
    var myDate = new Date(date);
    let FromDate;
    this.FromDate=moment(myDate).format("YYYY-MM-DD");
    this.setState({FromDate});
    }
  
  onChangeToDate(date, dateString) {
    var myDate = new Date(date);
    let ToDate;
    this.ToDate=moment(myDate).format("YYYY-MM-DD");
    this.setState({ToDate});
    }

  handleChangedepartment(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    // console.log(stores.JobOrder.department);
    // let filtereddata;
    // if (stores.JobOrder.department==="All")
    // {
    //   filtereddata=this.Comp;
    // }
    // else
    // {
    //   filtereddata= this.Comp.filter( function (data) {
    //     return (data.Dept === stores.JobOrder.department)
    //  });
    // }   
    //  var Complaint=filtereddata;
    //  this.Complaint=Complaint;
    //  this.setState({Complaint});
  }

  handleChangestatus(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    // if(stores.JobOrder.status==='')
    // this.Complaint=this.Comp;
    // else
    // {
    //   let filtereddata;
    //   filtereddata= this.Comp.filter( function (data) {
    //     return (data.Status === stores.JobOrder.status)
    // });
    // var Complaint=filtereddata;
    // this.Complaint=Complaint;
    // this.setState({Complaint});
    // }
  }

  componentDidMount() {
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
      if (this.FromDate==="")
      {
        this.FromDate=this.TodayDate;
      }
      if (this.ToDate==="")
      {
        this.ToDate=this.TodayDate;
      }
      axios.get("RIMCHallBooking/JobOrder/GetToDepartmentDetails")
      .then(res => {
        const ToDept = res.data;
        this.ToDept=ToDept;
        this.setState({ToDept});
    });
  
    axios.post("RIMCHallBooking/JobOrder/GetAllComplaintDetails_Datewise",{"Dept":"All","FromDate":this.FromDate,"ToDate":this.ToDate,"Status":"All"})
    .then(res => {
      if(localStorage.getItem("AdminPriority")==='1')
      {
        const Complaint = res.data;
        this.Complaint = Complaint;
        this.setState({Complaint});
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
      }
      var Time_below_10=0;
      var Time_10_20=0;
      var Time_20_30=0;
      var Time_above_30=0;
      var TotalCalls=0;
      for(var i=0;i<this.Complaint.length;i++)     
      {
        Time_below_10 = Number(Time_below_10) + Number(this.Complaint[i].Time_below_10);
        Time_10_20 = Number(Time_10_20) + Number(this.Complaint[i].Time_10_20);
        Time_20_30 = Number(Time_20_30) + Number(this.Complaint[i].Time_20_30);
        Time_above_30 = Number(Time_above_30) + Number(this.Complaint[i].Time_above_30);
      }
      
      this.Time_below_10=Time_below_10;
      this.setState({Time_below_10});
      this.Time_10_20=Time_10_20;
      this.setState({Time_10_20});
      this.Time_20_30=Time_20_30;
      this.setState({Time_20_30});
      this.Time_above_30=Time_above_30;
      this.setState({Time_above_30});
      TotalCalls=Number(this.Time_below_10)+Number(Time_10_20)+Number(Time_20_30)+Number(Time_above_30);      
      this.TotalCalls=TotalCalls;
      this.setState({TotalCalls});
    });
  }
 }

  searchdatewisedata()
  {
    var TodayDate = new Date(this.TodayDate);
    this.TodayDate=moment(TodayDate).format("YYYY-MM-DD");
    this.setState({TodayDate});
    if (this.FromDate==="")
    {
      this.FromDate=this.TodayDate;
    }
    if (this.ToDate==="")
    {
      this.ToDate=this.TodayDate;
    }
  
    console.log(this.FromDate);
    console.log("To Date",this.ToDate);
    axios.post("RIMCHallBooking/JobOrder/GetAllComplaintDetails_Datewise",{"Dept":stores.JobOrder.department,"FromDate":this.FromDate,"ToDate":this.ToDate,"Status":stores.JobOrder.status})
    .then(res => {
      console.log(res.data);
      var Complaint=res.data;
      this.Complaint=Complaint;
      this.setState({Complaint});
      var Time_below_10=0;
      var Time_10_20=0;
      var Time_20_30=0;
      var Time_above_30=0;
      var TotalCalls=0;
      for(var i=0;i<this.Complaint.length;i++)     
      {
        Time_below_10 = Number(Time_below_10) + Number(this.Complaint[i].Time_below_10);
        Time_10_20 = Number(Time_10_20) + Number(this.Complaint[i].Time_10_20);
        Time_20_30 = Number(Time_20_30) + Number(this.Complaint[i].Time_20_30);
        Time_above_30 = Number(Time_above_30) + Number(this.Complaint[i].Time_above_30);
      }
      
      this.Time_below_10=Time_below_10;
      this.setState({Time_below_10});
      this.Time_10_20=Time_10_20;
      this.setState({Time_10_20});
      this.Time_20_30=Time_20_30;
      this.setState({Time_20_30});
      this.Time_above_30=Time_above_30;
      this.setState({Time_above_30});
      TotalCalls=Number(this.Time_below_10)+Number(Time_10_20)+Number(Time_20_30)+Number(Time_above_30);      
      this.TotalCalls=TotalCalls;
      this.setState({TotalCalls});
      console.log(Time_below_10);
      console.log(Time_10_20);
      console.log(Time_20_30);
      console.log(Time_above_30);
      console.log(TotalCalls);
    });
  }


  navigateRoute = (url) => {
    this.history.push(url);
  };

  render() {
    const dateFormat = 'DD/MM/YYYY';
    var curr = new Date();
    var date = curr;
    var TodayDate = new Date(curr);
    this.TodayDate=moment(TodayDate).format("YYYY-MM-DD");
    this.CurrentDate=moment(date).format("DD/MM/YYYY");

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
          <div>
          <Row className="align-items-center">
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
          Requested Dept
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
          <select className="form-control" name="department" id="department" onChange={(e) => this.handleChangedepartment("department",e)} value={stores.JobOrder.department} required style={{width:"200px"}}>
            <option value='All'> All Department </option>
            {this.ToDept.map(data =>  
            <option key={data.Dept} value={data.Dept}>{data.Dept}</option>  
            )}           
          </select>
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
          <select className="form-control" name="status" id="status" onChange={(e) => this.handleChangestatus("status",e)} value={stores.JobOrder.status} required style={{width:"200px"}}>
          <option value='All'>All Status</option>
          <option value='New'>New </option>
          <option value='Acknowledged'>Acknowledged</option>
          <option value='Pending'>Pending</option>
          <option value='Completed'>Completed</option>
          <option value='Closed'>Closed</option>
          </select>
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0" style={{textAlign:"right"}}>
          From
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
          <DatePicker format={dateFormat} onChange={this.onChangeFromDate.bind(this)} defaultValue={moment(this.CurrentDate, dateFormat)} style={{width:"200px"}}/>
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0" style={{textAlign:"right"}}>
          To
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0" style={{verticalAlign:"bottom"}}>
          <DatePicker format={dateFormat} onChange={this.onChangeToDate.bind(this)} defaultValue={moment(this.CurrentDate, dateFormat)} style={{width:"200px"}}/>
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
          <button className="btn btn-primary" onClick={this.searchdatewisedata.bind(this)}>Search</button>
          </Col>
          <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0" >
          {(this.Complaint.length>=1) ?
          <ReactHTMLTableToExcel
                        id="test-table-xls-button" 
                        className="btn btn-primary"                                           
                        table="tblResult"
                        filename="Result"
                        sheet="tablexls"
                        buttonText="Export" />
          : null}
          </Col>
          </Row>
          </div>
          <div >
          {(this.Complaint.length>=1) ?
          <Table responsive bordered style={{width:"4000px",marginTop:"15px"}} id="tblResult">
          <thead style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}}>
          <tr>
          <th style={{width:"2%",textAlign:"center",verticalAlign:"middle"}}>S.No.</th>
          <th style={{width:"2%",textAlign:"center",verticalAlign:"middle"}}>Status</th>
          <th style={{width:"4%",textAlign:"center",verticalAlign:"middle"}}>Order No</th>
          <th style={{width:"4%",textAlign:"center",verticalAlign:"middle"}}>Order Dept</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Order By</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Order Date</th>
          <th style={{width:"6%",textAlign:"center",verticalAlign:"middle"}}>Requested Dept</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>User Complaint</th>
          <th style={{width:"6%",textAlign:"center",verticalAlign:"middle"}}>AcknowledgeBy</th>
          <th style={{width:"6%",textAlign:"center",verticalAlign:"middle"}}>AcknowledgeDate</th>
          <th style={{width:"6%",textAlign:"center",verticalAlign:"middle"}}>Allotted Person</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Work Status</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Pending By</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Pending Reason</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>ETC Time</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Pending Date</th>
          <th style={{width:"6%",textAlign:"center",verticalAlign:"middle"}}>Completed By</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Completed Date</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Closed By</th>
          <th style={{width:"5%",textAlign:"center",verticalAlign:"middle"}}>Closed Date</th>
          <th style={{width:"15%",textAlign:"center",verticalAlign:"middle"}}>TAT</th>
         </tr>
         </thead>
         {this.Complaint.map((data,i) => 
         <tbody>
           <tr><td style={{textAlign:"center"}}>{i+1}</td><td style={{textAlign:"center"}}>{data.Status}</td><td style={{textAlign:"center"}}>{data.OrderNo}</td><td style={{textAlign:"center"}}>{data.OrderDept}</td>
           <td style={{textAlign:"center"}}>{data.OrderBy}</td><td style={{textAlign:"center"}}>{data.OrderDate}</td><td style={{textAlign:"center"}}>{data.Dept}</td>
           <td>{data.Complaint}</td><td>{data.AcknowledgeBy}</td><td style={{textAlign:"center"}}>{data.AcknowledgeDate}</td>
           <td>{data.AllottedBy}</td><td>{data.WorkStatus}</td><td style={{textAlign:"center"}}>{data.PendingBy}</td><td style={{textAlign:"center"}}>{data.PendingReason}</td><td style={{textAlign:"center"}}>{data.ETCTime}</td><td style={{textAlign:"center"}}>{data.PendingDate}</td>
           <td style={{textAlign:"center"}}>{data.CompletedBy}</td><td style={{textAlign:"center"}}>{data.CompletedDate}</td><td style={{textAlign:"center"}}>{data.ClosedBy}</td><td style={{textAlign:"center"}}>{data.ClosedDate}</td><td style={{textAlign:"center",width:"5%"}}>{data.AtoB}</td>
           </tr>
         </tbody>
          )} 
         </Table>
          : null}
         {(this.Complaint.length===0) ? 
         <div style={{marginTop:"40px"}}>
           <center><span >There is No Data</span></center> 
         </div>
           : null}
          </div>
          <div className="row" style={{marginTop:"20px"}}>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-success text-white">Total Completed Calls : {this.TotalCalls}</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-warning text-dark"> &lt; 10 Mins : {this.Time_below_10}</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-info text-dark">11 - 20 Mins : {this.Time_10_20}</div>
            </div>            
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-secondary">21 - 30 Mins : {this.Time_20_30}</div>
            </div>
            <div className="col-2 text-center">
            <div className="p-1 mb-3 bg-danger text-white">&gt; 31 Mins : {this.Time_above_30}</div>
            </div>
        </div>
          </CardBody>
        </Card>
      </div>
    );
  }
}

export default JobOrder;
