import React, { Component } from 'react';
import { Card, CardBody, CardHeader,Button,Input} from 'reactstrap';
import {Form,message} from 'antd';
import axios from 'axios';
import { Select } from 'antd';

import { stores } from '../../stores/Stores';
import 'antd/dist/antd.css';
const Option = Select.Option;
const FormItem = Form.Item; 

class ComplaintType extends Component {

  constructor(props) {
    super(props); 
    this.history = props.history;
    this.ToDept=[];
    this.SubDept=[];
  }

  componentDidMount() {
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
      axios.get("RIMCHallBooking/JobOrder/GetToDepartmentDetails")
      .then(res => {
        const ToDept = res.data;
        this.ToDept=ToDept;
        this.setState({ToDept});
        });
        // axios.get("RIMCHallBooking/JobOrder/GetRequestedDepartmentDetails")
        // .then(res => {
        //   const RequestedDept = res.data;
        //   this.RequestedDept=RequestedDept;
        //   this.setState({RequestedDept});
        // });
      } 
    }

  onChangeToDept(value) {
    stores.JobOrder.department=value;
  }
  
  onSearchToDept(val) {
    stores.JobOrder.department=val;
  }  

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.form.validateFields((err, fieldsValue) => {
      if (!err) {
        console.log(fieldsValue);
        axios.post("RIMCHallBooking/JobOrder/SaveComplaintType",{"Dept":fieldsValue.Department,"ComplaintType":fieldsValue.ComplaintType})
        .then(res => {
          if(res.data.ReturnStatus===1)
          {
            message.success(res.data.ReturnMessage); 
            stores.JobOrder={};
            this.navigateRoute('/complainttypereport');
          }
      });
    }
  });
  }

  navigateRoute = (url) => {
    this.history.push(url);
    };


 render() {
  const { getFieldDecorator } = this.props.form;
    message.config({
      top: 75,
      duration: 3,
      maxCount: 3,
    });

    return (
      <div>
        <Card>
          <CardHeader style={{backgroundColor:"#f0f3f5"}}>
            <i className="fa fa-home"></i><label style={{color:"black"}}>Complaint Type Addition</label>
          </CardHeader>
          <CardBody>

          <Form onSubmit={this.handleSubmit} >
          <div className="row">
              <div className="col-md-12">
                  <h4 className="text-center"  style={{color:"rgb(8, 141, 165)"}}>Complaint Type Addition</h4>
              </div>
          </div>

          
                   
          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-3"></div>
          <div className="col-2" style={{textAlign:"right"}}>
          <label>Department:</label>
          </div>
          <div className="col-3" style={{textAlign:"left"}}>
          <FormItem>
          {getFieldDecorator('Department', {rules: [{ required: true, message: 'Department Required!' }],})(
          <Select showSearch  placeholder="Select To Department" optionFilterProp="children" 
          onSearch={this.onSearchToDept.bind(this)} onChange={this.onChangeToDept.bind(this)} filterOption={(input, option) =>
            option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{width:"100%"}} value={stores.JobOrder.department}>
          <Option value=''> Select To Department </Option>
          {this.ToDept.map(data =>  
          <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
          )}
        </Select>
          )}
          </FormItem>
          </div>
          <div className="col-4"></div>
          </div>

          <div className="row" style={{marginTop:"20px"}}>
          <div className="col-3"></div>
          <div className="col-2" style={{textAlign:"right"}}>
          <label>Complaint Type:</label>
          </div>
          <div className="col-3" style={{textAlign:"left"}}>
          <FormItem>
          {getFieldDecorator('ComplaintType', {rules: [{ required: true, message: 'Complaint Type Required!' }],})(
            <Input type="textarea" name="ComplaintType" id="ComplaintType" rows="4" placeholder="Complaint Type" />
          // <Input type="text" name="ComplaintType" id="ComplaintType" placeholder="Complaint Type" />
          )}
          </FormItem>
          </div>
          <div className="col-4"></div>
          </div>

          <div className="row">
            <div className="col-sm-12 text-center">
            <Button color="primary" className="px-4" style={{marginRight:"20px",backgroundColor:"rgb(8, 141, 165)"}}>Submit</Button>
            {/* <Button color="primary" className="px-4" style={{marginRight:"20px",backgroundColor:"rgb(8, 141, 165)"}} onClick={this.clearfield.bind(this)}>Clear</Button> */}
            </div>
          </div>


          </Form>
          </CardBody>
        </Card>
      </div>
    );
  }
}

export default ComplaintType=Form.create()(ComplaintType);