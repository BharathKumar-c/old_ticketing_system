import React, { Component } from 'react';
import axios from 'axios';
import {Helmet} from "react-helmet";
import { message } from 'antd';
import $ from 'jquery'; 
import { stores } from '../../../stores/Stores';
import cookie from 'react-cookies';
import { Form, Icon, Input } from 'antd';
import { Card, CardBody, CardGroup, Row, Col, Container,Modal,ModalBody,Button,ModalHeader} from 'reactstrap';
import 'antd/dist/antd.css';
const FormItem = Form.Item;

class Login extends Component {

  constructor(props) {
    super(props); 
    this.history = props.history;
    this.togglePrimary = this.togglePrimary.bind(this); 
    this.state = { modal: false, primary: false, visible: false,otpError:null };
}


togglePrimary() {
  this.setState({
      primary: !this.state.primary,
  });
}

handleChange(name,e) {
  stores.JobOrder[e.target.id] = e.target.value;
  this.setState({ [name]: e.target.value });
}

handleChangePassword()
  {
    if (this.handlevalidation()===true)
    {
      // if((stores.liverResection.otp!==undefined)&&(stores.liverResection.otp!=="")&&(stores.liverResection.otp!==null)&&((stores.liverResection.otp===localStorage.getItem('OTP')))&&(stores.liverResection.newpassword!==undefined)&&(stores.liverResection.newpassword!=="")&&(stores.liverResection.reenterpassword!==undefined)&&(stores.liverResection.reenterpassword!==""))
      axios.post("RIMCHallBooking/JobOrder/ChangePasswordDetails",{"NewPassword":stores.JobOrder.newpassword,"UserName":localStorage.getItem("EmpNo")})
      .then(res => {
        console.log(res.data);
        message.success(res.data.ReturnMessage);
        this.togglePrimary();
        // this.history.push('RegistrationForm');
        if(localStorage.getItem("AdminPriority") === "1")
              this.history.push('/dashboard');
              else
              if(localStorage.getItem("AdminPriority") === "0")
              this.history.push('/joborder');
              stores.JobOrder={};
              window.location.reload();
        });
    }
  }

  handlevalidation()
  {
    let formIsValid = false;

    if ((stores.JobOrder.newpassword===undefined)||(stores.JobOrder.newpassword===""))
    {
      formIsValid=false;            
      this.setState({ newpasswordError: (<small className="text-danger">New Password Required!</small>) })
    }
    else
    {
      this.setState({ newpasswordError: null });
      formIsValid=true;
    } 
    if ((stores.JobOrder.reenterpassword===undefined)||(stores.JobOrder.reenterpassword===""))
    {
      formIsValid=false;            
      this.setState({ reenterpasswordError: (<small className="text-danger">Re Enter Password Required!</small>) })
    }
    else
    {
      if ((stores.JobOrder.newpassword!==stores.JobOrder.reenterpassword))
      {
        formIsValid=false;            
        this.setState({ reenterpasswordError: (<small className="text-danger">Re Enter Password does not matched with New Password!</small>) })
      }
      else
      {
        this.setState({ reenterpasswordError: null });
        formIsValid=true;
      }      
    }  
    return formIsValid; 
}

componentDidMount() {
  $('#UserName').focus();
  cookie.save('ExamModelID', 1, { path: '/' });
  cookie.save('RemainingDays', 20, { path: '/' });
  cookie.save('logoLocation', "http://192.168.15.18/OnlineExamSchool/imgstyle/Logo.jpg", { path: '/' });
  }

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.form.validateFields((err, values) => {
      if (!err) {
       console.log(values);
        axios.post("RIMCHallBooking/JobOrder/LoginCheck",{"UserName":values.UserName,"Password":values.Password})
        .then(res => {
          console.log(res.data);
          stores.JobOrder.EmpName=res.data.EmpName;
          if(res.data.ReturnStatus===1)
          {
            localStorage.setItem('Username',("("+stores.JobOrder.EmpName+"-"+(res.data.UserName)+")")); 
            localStorage.setItem('EmpNo',res.data.UserName); 
            localStorage.setItem('Dept',res.data.Department);
            localStorage.setItem('Department',res.data.Department);
            localStorage.setItem("AdminPriority",res.data.AdminPriority);

            if(res.data.UserName===res.data.Password)
            {
              this.togglePrimary(); 
            }
            else
            {
              if(localStorage.getItem("AdminPriority") === "1")
              this.history.push('/dashboard');
              else
              if(localStorage.getItem("AdminPriority") === "0")
              this.history.push('/joborder');
              stores.JobOrder={};
              window.location.reload();
            }
          }
          else
          {         
              message.warning("Invalid UserID / Password");
              // this.props.form.resetFields();
            }
         });

      }
    });
  }


render() {
  message.config({
  top: 75,
  duration: 3,
  maxCount: 3,
 });
const { getFieldDecorator } = this.props.form;
return (
<div>
  <Container>
    <Row className="justify-content-center">
      <Col md="10">
        <CardGroup>
          <Card style={{backgroundColor:"transparent",borderColor:'transparent' }}>
            <CardBody className="text-center">


            <div>
            <Helmet bodyAttributes={{style: 'background: url("../../assets/img/1.jpg");height: 100%;background-position: center;background-repeat: no-repeat;background-size: cover;'}}/> 
            <div className="col-md-4" style={{"backgroundColor":"rgba(0,0,0,0.1)","borderColor":"rgba(0,0,0,0.1)",marginLeft:"-30%",marginTop:"45%",width:"80%"}}>
              <Form onSubmit={this.handleSubmit} >
              <div>
              <img src={'../../assets/img/avatars/Logo.jpg'} width="40%" alt="" style={{marginTop:'10px',borderRadius:"5px"}}/><br/>
              <h5 style={{"color":'white',marginTop:'20px'}}>Service Support System</h5>     
              <FormItem>
                {getFieldDecorator('UserName', {rules: [{ required: true, message: 'Username Required!' }],})(
                  <Input prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />} placeholder="Username" style={{width:"100%"}} />
                )}
                </FormItem>
                <FormItem>
                {getFieldDecorator('Password', {rules: [{ required: true, message: 'Password Required!' }],})(
                  <Input prefix={<Icon type="lock" style={{ color: 'rgba(0,0,0,.25)' }} />}  type="password" placeholder="Password" style={{width:"100%",height:"40px"}} />
                )}
                </FormItem>              
                <button type="submit" className="btn btn-success btn-large" style={{backgroundColor:"rgb(8, 141, 165)",color:"white",fontSize:"15px",borderColor:"rgb(8, 141, 165)",marginTop:"-5px",marginBottom:"20px"}}>Sign In</button>
                </div>
              </Form>
            </div>
           </div>

           <Modal isOpen={this.state.primary} toggle={this.togglePrimary} className={'modal-primary ' + this.props.className} style={{ marginTop: "200px" }}>
            <ModalHeader toggle={this.togglePrimary} style={{ backgroundColor: '#088DA5' }}>DR.RELA INSTITUTE AND MEDICAL CENTRE</ModalHeader>
            <ModalBody>
            {/* <div className="col-12">
            <Input type="password" className="form-control mb-2" name="otp" id="otp" onChange={(e) => this.handleChange("otp",e)} placeholder="OTP" style={{textAlign:"center"}} />
            <small className="text-danger"></small>
            {this.state.otpError}
            </div> */}
            <div className="col-12">
            <Input type="password" className="form-control mb-2" name="newpassword" id="newpassword" onChange={(e) => this.handleChange("newpassword",e)} placeholder="New Password" style={{textAlign:"center"}} />
            <small className="text-danger"></small>
            {this.state.newpasswordError}
            </div>
            <div className="col-12">
            <Input type="password" className="form-control mb-2" name="reenterpassword" id="reenterpassword" onChange={(e) => this.handleChange("reenterpassword",e)} placeholder="Reenter Password " style={{textAlign:"center"}} />
            {this.state.reenterpasswordError}
            </div>
            <div className="modal-body text-center">
                <Button color="primary" onClick={this.handleChangePassword.bind(this)} style={{marginRight:"10px"}}>Submit</Button>
                <Button color="primary" onClick={this.togglePrimary}>Cancel</Button>
            </div>
            </ModalBody>            
          </Modal>

           </CardBody>
           </Card>
           </CardGroup>
          </Col>
          </Row>
        </Container>
      </div>
    );
  }
}

export default Login=Form.create()(Login);