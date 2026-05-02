import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Input } from 'reactstrap';
import { stores } from '../../stores/Stores';
import axios from 'axios';
import { message } from 'antd';
import moment from 'moment';
// import ReactNotifications from 'react-browser-notifications';
import InputMask from 'react-input-mask';
// import {ToastContainer, ToastStore} from 'react-toasts';


// import { NotificationWindow } from 'react-notifications-component';


// import 'react-notifications-component/dist/theme.css'


import { Select } from 'antd';
import { store } from 'react-notifications-component';
const Option = Select.Option;
//import Notifier from "react-desktop-notification"

class JobOrderCreation extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.ComplaintType=[];
    this.Dept=[];
    this.ToDept=[];
    this.SubDept=[];
    this.RequestedWard=[];
    this.Complaint=[];
    this.remarks='';
    this.state = {
      dept:"",deptError:null,reqDeptError:null,
      subDept:"",subDeptError:null,
      complaint:"",complaintError:null,complainttypeError:null,remarksError:null
    }
    this.showNotifications = this.showNotifications.bind(this);
    this.handleClick = this.handleClick.bind(this);
  }

  componentDidMount() {
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
      axios.get("RIMCHallBooking/JobOrder/GetDepartmentDetails")
      .then(res => {
        const Dept = res.data;
        this.Dept=Dept;
        this.setState({Dept});
    });
    axios.get("RIMCHallBooking/JobOrder/GetToDepartmentDetails")
    .then(res => {
      const ToDept = res.data;
      this.Comp=res.data;
      this.ToDept=ToDept;
      this.setState({ToDept});
      let filtereddata;
      filtereddata= this.Comp.filter( function (data) {
      return (data.Dept !== localStorage.getItem('Dept'))
    });
    this.ToDept=filtereddata;
    this.setState({ToDept});
    });
    axios.get("RIMCHallBooking/JobOrder/GetRequestedWardDetails")
    .then(res => {
      const RequestedWard = res.data;
      this.RequestedWard=RequestedWard;
      this.setState({RequestedWard});
    });
    }
    
  }

  onSearchRequestedDept(val) {
    stores.JobOrder.requestedward=val;
  }

  onSearchToDept(val) {
    stores.JobOrder.department=val;
  }

  onSearchSubDept(val) {
    stores.JobOrder.subDept=val;
  }

  onSearchComplaintype(val) {
    stores.JobOrder.ComplaintType=val;
  }

  onSearchPriority(val)
  {
    store.JobOrder.Priority=val;
    console.log(store.JobOrder.Priority);

  }

  onChangePriority(value) {
    stores.JobOrder.Priority=value;
    console.log(value);
  }

  onChangeRequestedDept(value) {
    stores.JobOrder.requestedward=value;
  }

  onChangeToDept(value) {
    stores.JobOrder.department=value;
  //   axios.post("RIMCHallBooking/JobOrder/GetSubDepartmentDetails",{"Dept":stores.JobOrder.department})
  //   .then(res => {
  //     const SubDept = res.data;
  //     this.SubDept=SubDept;
  //     this.setState({SubDept});
  //  });
  axios.post("RIMCHallBooking/JobOrder/GetComplaintDetails",{"Dept":value,"subDept":stores.JobOrder.subDept})
    .then(res => {
      const ComplaintType = res.data;
      this.ComplaintType=ComplaintType;
      this.setState({ComplaintType});
  });
  }

  onChangeSubDept(value) {
    stores.JobOrder.subDept=value;
    axios.post("RIMCHallBooking/JobOrder/GetComplaintDetails",{"Dept":stores.JobOrder.department,"subDept":stores.JobOrder.subDept})
    .then(res => {
      const ComplaintType = res.data;
      this.ComplaintType=ComplaintType;
      this.setState({ComplaintType});
  });
  }

  // onChangePriority(name,e) {
  //   stores.JobOrder[e.target.id] = e.target.value;
  //   this.setState({ [name]: e.target.value });
  //   console.log(name);
  // }

  onChangeComplaintype(value) {
    stores.JobOrder.ComplaintType=value;
    console.log(stores.JobOrder.ComplaintType);
  }

  handlevalidation()
  {
    let formIsValid = false;

    if(localStorage.getItem('Dept')==='CALL CENTER')
    {
      if ((stores.JobOrder.requestedward===undefined)||(stores.JobOrder.requestedward===""))
      {
        formIsValid=false;            
        this.setState({ reqDeptError: (<small className="text-danger">Location Required!</small>) })
      }
      else
      {
        this.setState({ reqDeptError: null });
        formIsValid=true;
      }
    }    

    if ((stores.JobOrder.Priority===undefined)||(stores.JobOrder.Priority==="")||(stores.JobOrder.Priority===null))
    {
      formIsValid=false;            
      this.setState({ PriorityError: (<small className="text-danger">Priority Required!</small>) })
    }
    else
    {
      this.setState({ PriorityError: null });
      formIsValid=true;
    } 

    if ((stores.JobOrder.department===undefined)||(stores.JobOrder.department===""))
    {
      formIsValid=false;            
      this.setState({ deptError: (<small className="text-danger">To Department Required!</small>) })
    }
    else
    {
      this.setState({ deptError: null });
      formIsValid=true;
    }  
    // if ((stores.JobOrder.subDept===undefined)||(stores.JobOrder.subDept===""))
    // {
    //   formIsValid=false;            
    //   this.setState({ subDeptError: (<small className="text-danger">Sub Department Required!</small>) })
    // }
    // else
    // {
    //   this.setState({ subDeptError: null });
    //   formIsValid=true;
    // }
    if ((stores.JobOrder.ComplaintType===undefined)||(stores.JobOrder.ComplaintType===""))
    {
      formIsValid=false;            
      this.setState({ complainttypeError: (<small className="text-danger">Complaint Type Required!</small>) })
    }
    else
    {
      this.setState({ complainttypeError: null });
      formIsValid=true;
    } 
    if ((stores.JobOrder.complaint===undefined)||(stores.JobOrder.complaint===""))
    {
      formIsValid=false;            
      this.setState({ complaintError: (<small className="text-danger">Complaint Details Required!</small>) })
    }
    else
    {
      this.setState({ complaintError: null });
      formIsValid=true;
    } 
    if((stores.JobOrder.ComplaintType !== "Others"))
    {
      this.setState({ remarksError: null });
    }
    else
    if((stores.JobOrder.ComplaintType === "Others")) 
    {
      if ((this.remarks===undefined)||(this.remarks===""))
      {
        formIsValid=false;            
        this.setState({ remarksError: (<small className="text-danger">Other Complaint Type Required!</small>) })
      }
      else
      {
        this.setState({ remarksError: null });
        formIsValid=true;
      }  
    }
    
    return formIsValid; 
  }

  handleChange(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    // console.log(store.JobOrder.Priority);
    
    axios.post("RIMCHallBooking/JobOrder/GetSubDepartmentDetails",{"Dept":stores.JobOrder.department})
    .then(res => {
      const SubDept = res.data;
      this.SubDept=SubDept;
      this.setState({SubDept});
  });
  }

  handleChangeSubDept(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    axios.post("RIMCHallBooking/JobOrder/GetComplaintDetails",{"Dept":stores.JobOrder.department,"subDept":stores.JobOrder.subDept})
    .then(res => {
      const ComplaintType = res.data;
      this.ComplaintType=ComplaintType;
      this.setState({ComplaintType});
  });
  }


  handleChangeComplaintType(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
  }

  handleChangeRemarks(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    this.remarks = stores.JobOrder.remarks;
   
  }

  navigateRoute = (url) => {
    this.history.push(url);
    };

  handleSubmit(e){
    // ToastStore.success('Hey, it worked !');


    e.preventDefault();
    // Notifier.start("Title","Here is context","192.168.6.64","validated image url");
    // Notifier.start("Title","Here is context","192.168.6.64","validated image url","popwin1");
    // this.showNotifications();

    stores.JobOrder.subDept="";

    if(this.handlevalidation()===true)
    {
      if (localStorage.getItem('Dept')!=='Call Center')
      {
        stores.JobOrder.requestedward=" ";
      }
      if((stores.JobOrder.Priority!==undefined)&&(stores.JobOrder.Priority!=="")&&(stores.JobOrder.department!==undefined)&&(stores.JobOrder.department!=="")
      // &&(stores.JobOrder.subDept!==undefined)&&(stores.JobOrder.subDept!=="")
      &&(stores.JobOrder.ComplaintType!==undefined)&&(stores.JobOrder.ComplaintType!=="")&&(stores.JobOrder.complaint!==undefined)&&(stores.JobOrder.complaint!==""))
      {
      axios.post("RIMCHallBooking/JobOrder/SaveComplaintDetails",
      {"Priority":stores.JobOrder.Priority,"OrderBy":localStorage.getItem('Username'),"OrderDept":localStorage.getItem('Dept'),"RequestedDept":stores.JobOrder.requestedward,
      "Dept":stores.JobOrder.department,"SubDept":stores.JobOrder.subDept,"ComplaintType":stores.JobOrder.ComplaintType,"Complaint":stores.JobOrder.complaint,
      "Status":"New","ComplaintTypeOthers":stores.JobOrder.remarks,"ComplainantName":stores.JobOrder.complainantname, "MobileNo":stores.JobOrder.mobileno})
      .then(res => 
        {   
          console.log(res.data);
          message.success(res.data.ReturnMessage); 
          if(res.data.ReturnStatus===1) 
          {
            console.log(stores.JobOrder);
            if (res.data.MobileNo!=='')
            {
              this.message="Thanks for your Feedback. It has been registered with our "+stores.JobOrder.department+" Department and will be attended shortly.";
              this.phoneno=res.data.MobileNo;
              axios.get("https://alerts.qikberry.com/api/v2/sms/send?access_token=f61f0a429797f88328690649ed72cfb3&message="+this.message+"&sender=RELAIN&to="+this.phoneno+"&service=T")
              .then(res => {
              console.log(res);
            });
             
            }
            if (res.data.DeptMobileNo!=='')
            {
              // this.message="Your have received 1 Complaint from "+res.data.OrderDept+" and Complaint ID is"+res.data.OrderNo+". Kindly acknowledge for the same.";
              this.message="You have received 1 Complaint from "+res.data.OrderDept+" and Complaint ID is"+res.data.OrderNo+". Kindly acknowledge for the same.";
              this.phoneno=res.data.DeptMobileNo;
            axios.get("https://alerts.qikberry.com/api/v2/sms/send?access_token=f61f0a429797f88328690649ed72cfb3&message="+this.message+"&sender=RELAIN&to="+this.phoneno+"&service=T&entity_id=1201159098481286972&template_id=1207160992890351947")
            .then(res => {
            console.log(res);
            });
            }
          }
          stores.JobOrder={};      
        });
      // stores.JobOrder={};
      axios.get("RIMCHallBooking/JobOrder/GetAllComplaintDetails")
      .then(res => {
        if(localStorage.getItem('Dept')==='Call Center')
        {
          const Complaint = res.data;
          this.Complaint = Complaint;
          this.setState({Complaint});
        }
        else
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
      this.navigateRoute('/joborder');
      }
    }    
  }

  showNotifications() {
    if(this.n.supported()) this.n.show();
  }

  handleClick(event) {
    window.focus()
    this.n.close(event.target.tag);
  }


  render() {
    this.CurrentDate=moment(this.Complaint.OrderDate).format("DD/MM/YYYY");

    message.config({
      top: 75,
      duration: 3,
      maxCount: 3,
    });
    return (
      <div className="animated fadeIn">
        <Card>
          <CardHeader>
            <i className="fa fa-file-text-o"></i> Job Order Creation
          </CardHeader>
          <CardBody>


          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Priority:</label>
          </div>
          <div className="col-4">
          {/* <select className="form-control" name="Priority" id="Priority"onChange={(e) => this.onChangePriority("Priority",e)} value={stores.JobOrder.Priority}
           required>
            <option value=''> Select Priority </option>
            <option value="Urgent">Urgent</option>  
            <option value="Normal">Normal</option>
          </select> */}
           <Select showSearch  placeholder="Select Priority" optionFilterProp="children" 
            onSearch={this.onSearchPriority.bind(this)} onChange={this.onChangePriority.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} >
            <Option value=''> Select Priority </Option>
            <Option value="Urgent">Urgent</Option>  
            <Option value="Normal">Normal</Option>
            {/* {this.ToDept.map(data =>  
            <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
            )} */}
          </Select>
          {this.state.PriorityError}
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          <div className="col-3">
          </div>
          </div>
 
          
        
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>To Department:</label>
          </div>
          <div className="col-4">
          <Select showSearch  placeholder="Select To Department" optionFilterProp="children" 
            onSearch={this.onSearchToDept.bind(this)} onChange={this.onChangeToDept.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} >
            <Option value=''> Select To Department </Option>
            {this.ToDept.map(data =>  
            <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
            )}
          </Select>
          {this.state.deptError}
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          {/* <label>Sub Department:</label> */}
                                
          </div>
          <div className="col-3">
          {/* <Select showSearch  placeholder="Select Sub Department" optionFilterProp="children" 
            onSearch={this.onSearchSubDept.bind(this)} onChange={this.onChangeSubDept.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} value={stores.JobOrder.subDept}>
            <Option value=''> Select Sub Department </Option>
            {this.SubDept.map(data =>  
            <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
            )}
          </Select>
          {this.state.subDeptError} */}
          </div>
          </div>


          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Complaint Type:</label>
          </div>
          <div className="col-4">
          {/* <Select showSearch  placeholder="Select Complaint Type" optionFilterProp="children" 
            onSearch={this.onSearchComplaintype.bind(this)} onChange={this.onChangeComplaintype.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} >
            <Option value=''> Select Complaint Type </Option>
            {this.ComplaintType.map(data =>  
           <Option key={data.ComplaintType} value={data.ComplaintType}>{data.ComplaintType}</Option> 
            )}
             <option value="Others">Others</option>
          </Select> */}

          <select className="form-control" name="ComplaintType" id="ComplaintType" onChange={(e) => this.handleChange("ComplaintType",e)} value={stores.JobOrder.ComplaintType} required>
            <option value=''> Select ComplaintType </option>
            {this.ComplaintType.map(data =>  
            <option key={data.ComplaintType} value={data.ComplaintType}>{data.ComplaintType}</option>  
            )}
            {/* <option value="Others">Others</option> */}
          </select>
          {this.state.complainttypeError}
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          {((stores.JobOrder.ComplaintType === "Others")) ?
          <label>Remarks:</label>
          : null}
          </div>
          {((stores.JobOrder.ComplaintType === "Others")) ?
          <div className="col-3">
          <Input type="text" name="remarks" id="remarks" placeholder="Complain Type" onChange={(e) => this.handleChangeRemarks("remarks",e)} value={this.remarks} required/>
          {this.state.remarksError}
          </div>
          : null}
          </div>

          
          {(localStorage.getItem('Dept')==='Call Center') ?
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Location:</label>
          </div>
          <div className="col-4">
          <Select showSearch  placeholder="Select Location" optionFilterProp="children" 
            onSearch={this.onSearchRequestedDept.bind(this)} onChange={this.onChangeRequestedDept.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} >
            <Option value=''> Select Location </Option>
            {this.RequestedWard.map(data =>  
            <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
            )}
          </Select>

          {this.state.reqDeptError}
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          <div className="col-3">
          </div>
          </div>
           : null}

         

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Complainant's Name:</label>
          </div>
          <div className="col-5">
          <Input type="text" name="complainantname" id="complainantname" placeholder="Complainant's Name" onChange={(e) => this.handleChange("complainantname",e)} value={stores.JobOrder.complainant} required/>
          </div>
          <div className="col-1" style={{textAlign: "right"}}>
          <label>Mobile No:</label>
          </div>
          <div className="col-3" style={{textAlign: "right"}}>
          <InputMask type="text" mask="9999999999" className="form-control mb-2" name="mobileno" id="mobileno" placeholder="Mobile No"  maskChar={null} onChange={(e) => this.handleChange("mobileno",e)} />
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Complaint Description:</label>
          </div>
          <div className="col-5">
          <Input type="textarea" name="complaint" id="complaint" rows="2" placeholder="Complaint Description" onChange={(e) => this.handleChange("complaint",e)} value={stores.JobOrder.complaint} required/>
          {this.state.complaintError}
          </div>
          <div className="col-1" style={{textAlign: "right"}}>
          </div>
          <div className="col-3" style={{textAlign: "right"}}>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          <div className="col-4">
          <center>
              <button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} onClick={this.handleSubmit.bind(this)}>Submit</button>&nbsp;&nbsp;
              <a href="#/joborder"><button type="cancel" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} >Cancel</button></a>
          </center>
          </div>
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          </div>
          <div>

        {/* <ReactNotifications
          onRef={ref => (this.n = ref)} // Required
          title="Some Title" // Required
          body="This is the body!"
          icon="devices-logo.png"
          tag="abcdef"
          onClick={event => this.handleClick(event)}
        /> */}

        {/* <button onClick={this.showNotifications}>
          Notify Me!
        </button> */}
 {/* <ToastContainer /> */}
      </div>
          </CardBody>
        </Card>
      </div>
    );
  }
}

export default JobOrderCreation;
