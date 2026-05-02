import React, { Component } from 'react';
//import { NavLink } from 'react-router-dom';
import { DropdownItem, DropdownMenu, DropdownToggle, Nav, ModalBody,Input,Button,Modal, ModalHeader} from 'reactstrap';
import PropTypes from 'prop-types';
import axios from 'axios';
import { AppHeaderDropdown, AppSidebarToggler } from '@coreui/react';
import { stores } from '../../stores/Stores';
import { message } from 'antd';

const propTypes = {
  children: PropTypes.node,
};

const defaultProps = {};

class DefaultHeader extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;    
    this.state = { modal: false, primary: false, visible: false,newpasswordError:null,reenterpasswordError:null};
    this.togglePrimary = this.togglePrimary.bind(this);
};

togglePrimary() {
  this.setState({ reenterpasswordError: null });
  this.setState({ newpasswordError: null });
  this.setState({
      primary: !this.state.primary,
  });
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

logout()
{
  axios.post("RIMCHallBooking/JobOrder/UpdateLoginSessionDetails",{"ResultId":localStorage.getItem("resultid"),"UserName":localStorage.getItem("EmpNo")})
  .then(res => {
    });
  localStorage.removeItem("Username");
  localStorage.removeItem("EmpNo");
  localStorage.removeItem("Dept");
  localStorage.removeItem("resultid");
  localStorage.clear();
  window.location = "/";
}

handleSubmit()
{
  if (this.handlevalidation()===true)
  {
    axios.post("RIMCHallBooking/JobOrder/ChangePasswordDetails",{"NewPassword":stores.JobOrder.newpassword,"UserName":localStorage.getItem("EmpNo")})
    .then(res => {
      console.log(res.data);
      message.success(res.data.ReturnMessage);
      // stores.JobOrder={};
      this.togglePrimary();
      });
  }
}
  
onbeforeunload (event) {
  this.logout();
  var message = 'Important: Please click on \'Save\' button to leave this page.';
  if (typeof event == 'undefined') {
      event = window.event;
  }
  if (event) {
      event.returnValue = message;
  }
  return message;
}

componentDidMount() {
  axios.post("RIMCHallBooking/JobOrder/GetNotificationDetails",{"UserName":localStorage.getItem("EmpNo")})
  .then(res => {
    const TotalCount = res.data.TotalCount;
    this.TotalCount=TotalCount;
    this.setState({TotalCount});

    const NewComplaintCount = res.data.NewComplaintCount;
    this.NewComplaintCount=NewComplaintCount;
    this.setState({NewComplaintCount});

    const AcknowledgementCount = res.data.AcknowledgementCount;
    this.AcknowledgementCount=AcknowledgementCount;
    this.setState({AcknowledgementCount});

    const PendingCount = res.data.PendingCount;
    this.PendingCount=PendingCount;
    this.setState({PendingCount});

    const CompletedCount = res.data.CompletedCount;
    this.CompletedCount=CompletedCount;
    this.setState({CompletedCount});

    const ClosedCount = res.data.ClosedCount;
    this.ClosedCount=ClosedCount;
    this.setState({ClosedCount});
  });   
}

handleChange(name,e) {
  stores.JobOrder[e.target.id] = e.target.value;
  this.setState({ [name]: e.target.value });
}

  render() {
    message.config({
      top: 75,
      duration: 3,
      maxCount: 3,
    });
    // eslint-disable-next-line
    const { children, ...attributes } = this.props;

    return (
      <React.Fragment>
        
        <AppSidebarToggler className="d-lg-none" display="md" mobile />
       
        {/* <AppNavbarBrand
          full={{ src: logo, width: 150, height: 40, alt: 'Rela Logo' }}
          minimized={{ src: sygnet, width: 30, height: 30, alt: 'Rela Logo' }}
        /> */}
        {/* <AppSidebarToggler className="d-md-down-none" display="lg" /> */}
        {(localStorage.getItem("AdminPriority") === "1") ?
        <AppSidebarToggler className="d-md-down-none" display="lg"  style={{marginLeft:"10px"}}/> 
        : null}
        {/* <img src={'../../assets/img/avatars/Logo2.png'} alt="Rela Logo" style={{marginLeft:"500px",height:53,borderRadius:'3px'}} /> */}
        <label style={{marginLeft:"36%",fontSize:"35px",color:"white"}}>SERVICE SUPPORT SYSTEM</label>
        {/* <h2 style={{color:"orange", marginLeft:"300px",fontFamily:"'Open Sans', sans-serif"}}>DR.RELA INSTITUTE AND MEDICAL CENTRE</h2>  */}


        <Nav className="ml-auto" navbar>
        {/* <AppHeaderDropdown direction="down">
            <DropdownToggle nav>
            <NavItem className="d-md-down-none">
            <NavLink to="#" className="nav-link"><i className="icon-bell"></i><Badge pill color="danger">{this.TotalCount}</Badge></NavLink>
          </NavItem>
            </DropdownToggle>
            <DropdownMenu right style={{ right: 'auto',width:"250px" }}>
              <DropdownItem header tag="div" className="text-center"><strong>Notification Details</strong></DropdownItem>
              <DropdownItem><i className="fa fa-envelope-o"></i> Complaint Registered <Badge color="primary">{this.NewComplaintCount}</Badge></DropdownItem>
              <DropdownItem><i className="fa fa-check"></i> Complaint Acknowledged <Badge color="warning">{this.AcknowledgementCount}</Badge></DropdownItem>
              <DropdownItem><i className="fa fa-tasks"></i> Complaint Pending <Badge color="danger">{this.PendingCount}</Badge></DropdownItem>
              <DropdownItem><i className="fa fa-comments"></i> Complaint Completed <Badge color="info">{this.CompletedCount}</Badge></DropdownItem>
              <DropdownItem><i className="fa fa-bell-o"></i>Complaint Closed <Badge color="dark">{this.ClosedCount}</Badge></DropdownItem>
            </DropdownMenu>
          </AppHeaderDropdown> */}
          <AppHeaderDropdown direction="down">
            <DropdownToggle nav>
              <img src={'../../assets/img/avatars/User.jpg'} className="img-avatar" alt="admin@bootstrapmaster.com" style={{marginRight:"10px"}} />
            </DropdownToggle>
            <DropdownMenu right style={{ right: 'auto' }}>
              <DropdownItem onClick={this.togglePrimary}><i className="fa fa-key"></i> Change Password</DropdownItem>
              <DropdownItem onClick={this.logout.bind(this)}><i className="fa fa-lock"></i> Logout</DropdownItem>
            </DropdownMenu>
            {/* <Beforeunload onBeforeunload={this.onbeforeunload.bind(this)} /> */}
          </AppHeaderDropdown>
        </Nav>
        <Modal isOpen={this.state.primary} toggle={this.togglePrimary} className={'modal-primary ' + this.props.className} style={{ marginTop: "200px" }}>
            <ModalHeader toggle={this.togglePrimary} style={{ backgroundColor: '#088DA5' }}>DR.RELA INSTITUTE AND MEDICAL CENTRE</ModalHeader>
            <ModalBody>
            <div className="col-12">
            <Input type="password" className="form-control mb-2" name="newpassword" id="newpassword" onChange={(e) => this.handleChange("newpassword",e)} placeholder="New Password" style={{textAlign:"center"}}/>
            {this.state.newpasswordError}
            </div>
            <div className="col-12">
            <Input type="password" className="form-control mb-2" name="reenterpassword" id="reenterpassword" onChange={(e) => this.handleChange("reenterpassword",e)} placeholder="Reenter Password" style={{textAlign:"center"}}/>
            {this.state.reenterpasswordError}
            </div>
            <div className="modal-body text-center">
                <Button color="primary" onClick={this.handleSubmit.bind(this)} style={{marginRight:"10px"}}>Submit</Button>
                <Button color="primary" onClick={this.togglePrimary}>Cancel</Button>
            </div>
            </ModalBody>            
          </Modal>
        {/* <AppAsideToggler className="d-md-down-none" /> */}
        {/*<AppAsideToggler className="d-lg-none" mobile />*/}
      </React.Fragment>
    );
  }
}

DefaultHeader.propTypes = propTypes;
DefaultHeader.defaultProps = defaultProps;

export default DefaultHeader;
