import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Input,Button } from 'reactstrap';
import { stores } from '../../stores/Stores';
import axios from 'axios';
import {Form} from 'antd';
import $ from 'jquery';
import 'antd/dist/antd.css';
import { message } from 'antd';
const FormItem = Form.Item; 

class JobOrder_Acknowledge extends Component {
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
    axios.post("RIMCHallBooking/JobOrder/GetParticularComplaintDetails",{"ID":localStorage.getItem("OrderNo")})
    .then(res => {
      console.log(res.data[0]);
      this.props.form.setFieldsValue(res.data[0]);
      this.props.form.setFieldsValue({Pending: '-'});
      $("#Pending").prop('disabled', true);
      $("#Pending_Details").hide();
      $("#Cancel_Details").hide();
      this.props.form.setFieldsValue({ETCTime: '-'});
      $("#ETCTime").prop('disabled', true);
      this.props.form.setFieldsValue({Cancel: '-'});
      $("#Cancel").prop('disabled', true);
  });
    }
  }

  Change_Complaint_Status(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    if(stores.JobOrder.ComplaintStatus==="Pending")
    {
      $("#Cancel_Details").hide();
      $("#Pending").prop('disabled', false);
      $("#ETCTime").prop('disabled', false);
      this.props.form.setFieldsValue({Pending: ''});
      this.props.form.setFieldsValue({ETCTime: ''});
      $("#Pending_Details").show();
    }
    else
    if(stores.JobOrder.ComplaintStatus==="Completed")
    {
      $("#Cancel_Details").hide();
      $("#Pending").prop('disabled', true);
      $("#ETCTime").prop('disabled', true);
      this.props.form.setFieldsValue({Pending: '-'});
      this.props.form.setFieldsValue({ETCTime: '-'});
      $("#Pending_Details").hide();
    }
    else
    if(stores.JobOrder.ComplaintStatus==="Cancel")
    {
      $("#Pending").prop('disabled', true);
      $("#ETCTime").prop('disabled', true);
      this.props.form.setFieldsValue({Pending: '-'});
      this.props.form.setFieldsValue({ETCTime: '-'});
      $("#Pending_Details").hide();
      $("#Cancel_Details").show();
      $("#Cancel").prop('disabled', false);
      this.props.form.setFieldsValue({Cancel: ''});
    }
  }

  handleChange(name,e) {
    stores.JobOrder[e.target.id] = e.target.value;
    this.setState({ [name]: e.target.value });
    console.log(stores.JobOrder);
  }

  navigateRoute = (url) => {
    this.history.push(url);
    };


    handleSubmit = (e) => {
      e.preventDefault();
      this.props.form.validateFields((err, fieldsValue) => {
        if (!err) {
          console.log(fieldsValue);
          axios.post("RIMCHallBooking/JobOrder/UpdateComplaintDetails",
          {
          "OrderNo":fieldsValue.OrderNo,"OrderDate":fieldsValue.OrderDate,"AcknowledgeBy":localStorage.getItem('Username'),
          "WorkStatus":fieldsValue.workstatus,"AllottedBy":fieldsValue.AllottedBy,
          "ComplaintStatus":fieldsValue.ComplaintStatus,"CompletedBy":localStorage.getItem('Username'),"PendingBy":localStorage.getItem('Username'),"Status":"Acknowledged",
          "PendingReason":fieldsValue.Pending,"ETCTime":fieldsValue.ETCTime,
          "ClosedBy":localStorage.getItem('Username'),"CanceledBy":localStorage.getItem('Username'),
          "CanceledReason":fieldsValue.Cancel
        })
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
    });
    }

  render() {
    const { getFieldDecorator } = this.props.form;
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

          <Form onSubmit={this.handleSubmit} >
          <div className="row">
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Order No:</label>
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('OrderNo', {rules: [{ required: true, message: 'OrderNo Required!' }],})(
            <Input  type="text" placeholder="orderNo" style={{height:"100%"}} readOnly/>
          )}
          </FormItem>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Order Date:</label>
                                
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('OrderDate', {rules: [{ required: true, message: 'Order Date Required!' }],})(
            <Input type="text" readOnly/>
          )}
          </FormItem>
          
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Department:</label>
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('Dept', {rules: [{ required: true, message: 'Department Required!' }],})(
            <Input type="text" readOnly/>
          )}
          </FormItem>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          {/* <label>Sub Department:</label> */}
                                
          </div>
          <div className="col-3">
          {/* <FormItem>
          {getFieldDecorator('SubDept', {rules: [{ required: true, message: 'Sub Department Required!' }],})(
            <Input type="text" readOnly/>
          )}
          </FormItem> */}
          </div>
          </div>
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>User Complaints:</label>
          </div>
          <div className="col-8">
          <FormItem>
          {getFieldDecorator('Complaint', {rules: [{ required: true, message: 'Complaint Required!' }],})(
           <Input type="textarea" name="complaint" id="complaint" rows="2" value={stores.JobOrder.complaint} readOnly/>
          )}
          </FormItem>
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Technician Description:</label>
          </div>
          <div className="col-8">
          <FormItem>
          {getFieldDecorator('workstatus', {rules: [{ required: true, message: 'Complaint Status Description Required!' }],})(
            <Input type="textarea" name="workstatus" id="workstatus" rows="2" placeholder="Complaint Status Description Details..." onChange={(e) => this.handleChange("workstatus",e)} value={stores.JobOrder.workstatus}/>
          )}
          </FormItem>          
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          
         
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Allotted By:</label>
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('AllottedBy', {rules: [{ required: true, message: 'Complaint Status Description Required!' }],})(
            <Input type="text" readOnly/>
          )}
          </FormItem>
          </div>

          <div className="col-2" style={{textAlign: "right"}}>
          <label>Complaint Status:</label>
          </div>
          <div className="col-3">
            <FormItem>
            {getFieldDecorator('ComplaintStatus', {rules: [{ required: true, message: 'Complaint Status Required!' }],})(
              <select className="form-control" name="ComplaintStatus" id="ComplaintStatus" onChange={(e) => this.Change_Complaint_Status("ComplaintStatus",e)}>
              <option value=''> Select Complaint Status</option>
              <option value='Pending'>Pending</option>
              <option value='Completed'>Completed</option>
              <option value='Cancel'>Cancel</option>    
              </select>
            )}
            </FormItem>          
          </div>
          </div>
          <div className="row" style={{marginTop:"20px"}}>         
          </div>


          <div className="row" id="Pending_Details">
          <div className="col-2" style={{textAlign: "right"}}>
          <label id="Label_Pending">Reason for Pending:</label>  
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('Pending', {rules: [{ required: true, message: 'Pending Required!' }],})(
            <Input type="text" name="pending" id="pending" rows="2" placeholder="Pending Reason"/>
          )}
          </FormItem>          
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Estimated Time to Complete(ETC):</label>
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('ETCTime', {rules: [{ required: true, message: 'Estimated Time Required!' }],})(
          <Input type="text" name="etctime" id="etctime" rows="2" placeholder="Estimated Time to Complete"/>
          )}
          </FormItem>          
          </div>
          </div>

          <div className="row" style={{marginTop:"20px"}} id="Cancel_Details">
          <div className="col-2" style={{textAlign: "right"}}>
          </div>
          <div className="col-3">
          </div>
          <div className="col-2" style={{textAlign: "right"}}>
          <label>Reason for Cancellation:</label>                                
          </div>
          <div className="col-3">
          <FormItem>
          {getFieldDecorator('Cancel', {rules: [{ required: true, message: 'Cancellation Reason Required!' }],})(
         <Input type="text" name="cancel" id="cancel" rows="2"  placeholder="Cancellation Reason"/>
          )}
          </FormItem>          
          </div>
          </div>
         

          <div className="row">
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          <div className="col-4">
          <center>
          <Button color="primary" className="px-4" style={{marginRight:"20px",backgroundColor:"rgb(8, 141, 165)"}}>Update</Button>
          </center>
          </div>
          <div className="col-4" style={{textAlign: "right"}}>
          </div>
          </div>
          </Form>

          </CardBody>
        </Card>
      </div>
    );
  }
}

export default JobOrder_Acknowledge=Form.create()(JobOrder_Acknowledge);