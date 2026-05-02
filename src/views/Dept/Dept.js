import React, { Component } from 'react';
import { Card, CardBody, CardHeader, Col, Row } from 'reactstrap';

class Flags extends Component {
  render() {
    return (
      <div className="animated fadeIn">
        <Row>
          <Col xs="12">
        <Card>
          <CardHeader>
            <i className="fa fa-plus-circle"></i> Department Creation
          </CardHeader>
          <CardBody>
              <div className="widgets">
                <div className="row">
                    <div className="col-md-12">
                    <div className="col-md-6">
                            <div className="form-group has-feedback">
                                <label>Department:</label>
                                <input type="text" className="form-control" id="section" name="section" placeholder="Section" maxLength="50" required={true}/>
                            </div>
                            <center>
                                <button type="submit" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}} >Submit</button>&nbsp;&nbsp;
                                <a href="#/section/section"><button type="cancel" className="btn btn-primary" style={{backgroundColor:"rgb(8, 141, 165)",color:"white"}}>Cancel</button></a></center>
                        </div>
                    </div>
                </div>
              </div>
              </CardBody>
        </Card>
        </Col>
        </Row>
      </div>
    );
  }
}

export default Flags;
