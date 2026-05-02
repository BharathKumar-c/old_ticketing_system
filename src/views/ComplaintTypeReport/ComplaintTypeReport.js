import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Col, Row } from 'reactstrap';
import axios from 'axios';
import './JobOrder.css';
import 'react-bootstrap-table/dist/react-bootstrap-table-all.min.css';
import { stores } from '../../stores/Stores';
var ReactBsTable = require('react-bootstrap-table');
var BootstrapTable = ReactBsTable.BootstrapTable;
var TableHeaderColumn = ReactBsTable.TableHeaderColumn;

class ComplaintTypeReport extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.ComplaintType=[];
  }

componentDidMount() {
  if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
    this.navigateRoute('/login');
    window.location.reload();
  }
  else {
    axios.get("RIMCHallBooking/JobOrder/GetComplaintTypeDetails")
    .then(res => {
      console.log(res.data);
      const ComplaintType = res.data;
      this.ComplaintType=ComplaintType;
      this.setState({ComplaintType});
      console.log(this.ComplaintType);
      });
  
      var options = {
        page: 1,  
        sizePerPageList: [ {
          text: '10', value: 10
        } ], 
        sizePerPage: 10,
        pageStartIndex: 1,
        paginationShowsTotal: this.renderShowsTotal,
      };
  
      this.options=options;
      this.setState({options});
   }
  }

  EditComplaintType(cell, row, enumObject, rowIndex) {
    return (
        <span className="badge badge-primary" onClick={() =>this.EditJobOrder(cell, row, rowIndex)}  style={{fontSize:"100%"}}>Edit</span>
    )
  }

  AddComplaintType()
  {
    this.navigateRoute('/complainttype');
    window.location.reload();
  }

  EditJobOrder(cell, row, rowIndex) {
    console.log(row);
    stores.JobOrder.department=row.Dept;
    stores.JobOrder.ComplaintType=row.ComplaintType;
    stores.JobOrder.subDept=row.SubDept;
    stores.JobOrder.SNo=row.SNo;
    stores.JobOrder.ComplaintTypeID=row.ComplaintTypeID;
    this.navigateRoute('/complainttype');
  }

  
  navigateRoute = (url) => {
    this.history.push(url);
    };


  render() {
    return (
      <div className="animated fadeIn">
        <Row>
          <Col xs="12">
        <Card>
          <CardHeader>
            <i className="fa fa-plus-circle"></i> Complaint Type Creation
          </CardHeader>
          <CardBody>
            <div className="col-12" style={{textAlign:"right",marginLeft:"20px",marginBottom:"20px"}}>
            <button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} onClick={this.AddComplaintType.bind(this)}>Add Complaint Type</button>&nbsp;&nbsp;
            </div>
            <BootstrapTable data={this.ComplaintType} pagination options={ this.options } renderShowsTotal tableStyle={{width:"100%",overflowX: 'scroll'}} headerStyle={{backgroundColor:"rgb(8, 141, 165)",color:"white",width:'100%'}} bodyStyle={{width:'100%'}} >
            <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'10%'} isKey dataField='SNo' tdStyle={{ whiteSpace: 'normal',textAlign:"center" }} >S.No</TableHeaderColumn>
            <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'15%'} dataField='Dept' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Department" } }>Department</TableHeaderColumn>
            {/* <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'10%'} dataField='SubDept' tdStyle={{ whiteSpace: 'normal',textAlign:"center"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Sub Dept" } }>Sub Dept</TableHeaderColumn> */}
            <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'75%'} dataField='ComplaintType' tdStyle={{ whiteSpace: 'normal',textAlign:"left"}} filter={ { type: 'TextFilter', delay: 500, placeholder:"Complaint Type" } }>Complaint Type</TableHeaderColumn>
            {/* <TableHeaderColumn thStyle={{textAlign:"center",color:"white"}} width={'10%'} dataField='button' dataFormat={this.EditComplaintType.bind(this)} tdStyle={{textAlign:"center"}}></TableHeaderColumn> */}
            </BootstrapTable>
          </CardBody>
        </Card>
        </Col>
        </Row>
      </div>
    );
  }
}

export default ComplaintTypeReport;
