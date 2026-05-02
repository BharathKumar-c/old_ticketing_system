import React, { Component} from 'react';
import {
  Card,
  CardBody,
  Col,
  Row,CardHeader,CardColumns
} from 'reactstrap';
import axios from 'axios';
import {Pie,Bar} from 'react-chartjs-2';
import { DatePicker } from 'antd';
import 'antd/dist/antd.css';
import moment from 'moment';
import { stores } from '../../stores/Stores';
import { Select } from 'antd';
const Option = Select.Option;

const orderdatalabelpositions = {
  tooltips: {
      enabled: true,
  },
  maintainAspectRatio: false,
  legend: {
      display: true,
      labels: {
          boxWidth: 11
      },
      position: 'right'
  }
};

const optionsBar = {
  scales: {
      yAxes: [{
          ticks: {
              beginAtZero: true,
              min: 0
          }
      }]
  },
  tooltips: {
      enabled: true,
  },
  maintainAspectRatio: false,
  legend: {
      display: false,
  }
};



class Dashboard extends Component {
  constructor(props) {
    super(props); 
    this.history = props.history;
    this.chartlabel=[];
    this.chartdata=[];
    this.FromDate={};
    this.ToDept=[];
    this.ToDate={};
    this.CurrentDate={};
    this.TodayDate={};
  }
  
  onSearch(val) {
    stores.JobOrder.department=val;
  }

  navigateRoute = (url) => {
    this.history.push(url);
    };

  onChange(value) {
    console.log(`selected ${value}`);
    stores.JobOrder.department=value;
  }

  handleChange(name,e) {
    stores.JobOrder.department = e.target.value;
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

  componentDidMount() {
    if ((localStorage.getItem("Username") === undefined)||(localStorage.getItem("Username") === null)) {
      this.navigateRoute('/login');
      window.location.reload();
    }
    else {
      var TodayDate = new Date();
      //this.TodayDate=moment(TodayDate).format("DD/MM/YYYY");
      this.setState({TodayDate});
      this.FromDate=this.TodayDate;
      this.ToDate=this.TodayDate;
      console.log(this.TodayDate);
  
      axios.get("RIMCHallBooking/JobOrder/GetToDepartmentDetails")
      .then(res => {
        const ToDept = res.data;
        this.ToDept=ToDept;
        this.setState({ToDept});
    });
  
      axios.post("RIMCHallBooking/JobOrder/GetComplaintDetailsCount",{"Dept":"All","FromDate":this.FromDate,"ToDate":this.ToDate})
      .then(res => {
      console.log(res.data);
      const TotalCount = res.data.TotalCount;
      this.TotalCount=TotalCount;
      this.setState({TotalCount});
  
      const NewComplaintCount = res.data.NewComplaintCount;
      this.NewComplaintCount=NewComplaintCount;
      this.setState({NewComplaintCount});
  
      var chartlabel='Received';
      this.chartlabel[0]=chartlabel;
      this.setState({chartlabel});
      var chartdata=this.NewComplaintCount;
      this.chartdata[0]=chartdata;
      this.setState({chartdata});
      
  
      const AcknowledgementCount = res.data.AcknowledgementCount;
      this.AcknowledgementCount=AcknowledgementCount;
      this.setState({AcknowledgementCount});
  
      chartlabel='Acknowledged';
      this.chartlabel[1]=chartlabel;
      this.setState({chartlabel});
      chartdata=this.AcknowledgementCount;
      this.chartdata[1]=chartdata;
      this.setState({chartdata});
   
  
      const PendingCount = res.data.PendingCount;
      this.PendingCount=PendingCount;
      this.setState({PendingCount});
  
  
      chartlabel='Pending';
      this.chartlabel[2]=chartlabel;
      this.setState({chartlabel});
      chartdata=this.PendingCount;
      this.chartdata[2]=chartdata;
      this.setState({chartdata});
  
  
      const CompletedCount = res.data.CompletedCount;
      this.CompletedCount=CompletedCount;
      this.setState({CompletedCount});
  
      
      chartlabel='Completed';
      this.chartlabel[3]=chartlabel;
      this.setState({chartlabel});
      chartdata=this.CompletedCount;
      this.chartdata[3]=chartdata;
      this.setState({chartdata});
  
  
      const ClosedCount = res.data.ClosedCount;
      this.ClosedCount=ClosedCount;
      this.setState({ClosedCount});
  
      chartlabel='Closed';
      this.chartlabel[4]=chartlabel;
      this.setState({chartlabel});
      chartdata=this.ClosedCount;
      this.chartdata[4]=chartdata;
      this.setState({chartdata});
      console.log(this.chartlabel);
      console.log(this.chartdata);    
  
  
      const label = Object.keys(this.chartlabel).map((key) => this.chartlabel[key]);
      const data = Object.keys(this.chartdata).map((key) => this.chartdata[key]);
      const pie_stores = {
          labels: label,
          datasets: [
              {
                  data: data,                        
                  backgroundColor: [
                    'rgb(6, 152, 201)',
                    'rgb(255, 193, 7)',
                    'rgb(248, 108, 107)',
                    'rgb(219, 242, 227)',
                    'rgb(14, 15, 15)'
                  ],
              }],
      };
      var pie_store = pie_stores;
      this.pie_store=pie_store;
      this.setState({pie_store});
    });
    }
 }

GetComplaintDetailsCount() {
  axios.post("RIMCHallBooking/JobOrder/GetComplaintDetailsCount",{"Dept":stores.JobOrder.department,"FromDate":this.FromDate,"ToDate":this.ToDate})
  .then(res => {
    console.log(res.data);
    const TotalCount = res.data.TotalCount;
    this.TotalCount=TotalCount;
    this.setState({TotalCount});

    const NewComplaintCount = res.data.NewComplaintCount;
    this.NewComplaintCount=NewComplaintCount;
    this.setState({NewComplaintCount});

    var chartlabel='Received';
    this.chartlabel[0]=chartlabel;
    this.setState({chartlabel});
    var chartdata=this.NewComplaintCount;
    this.chartdata[0]=chartdata;
    this.setState({chartdata});
    

    const AcknowledgementCount = res.data.AcknowledgementCount;
    this.AcknowledgementCount=AcknowledgementCount;
    this.setState({AcknowledgementCount});

    chartlabel='Acknowledged';
    this.chartlabel[1]=chartlabel;
    this.setState({chartlabel});
    chartdata=this.AcknowledgementCount;
    this.chartdata[1]=chartdata;
    this.setState({chartdata});
 

    const PendingCount = res.data.PendingCount;
    this.PendingCount=PendingCount;
    this.setState({PendingCount});


    chartlabel='Pending';
    this.chartlabel[2]=chartlabel;
    this.setState({chartlabel});
    chartdata=this.PendingCount;
    this.chartdata[2]=chartdata;
    this.setState({chartdata});


    const CompletedCount = res.data.CompletedCount;
    this.CompletedCount=CompletedCount;
    this.setState({CompletedCount});

    
    chartlabel='Completed';
    this.chartlabel[3]=chartlabel;
    this.setState({chartlabel});
    chartdata=this.CompletedCount;
    this.chartdata[3]=chartdata;
    this.setState({chartdata});


    const ClosedCount = res.data.ClosedCount;
    this.ClosedCount=ClosedCount;
    this.setState({ClosedCount});

    chartlabel='Closed';
    this.chartlabel[4]=chartlabel;
    this.setState({chartlabel});
    chartdata=this.ClosedCount;
    this.chartdata[4]=chartdata;
    this.setState({chartdata});
    console.log(this.chartlabel);
    console.log(this.chartdata);    


    const label = Object.keys(this.chartlabel).map((key) => this.chartlabel[key]);
    const data = Object.keys(this.chartdata).map((key) => this.chartdata[key]);
    const pie_stores = {
        labels: label,
        datasets: [
            {
                data: data,                        
                backgroundColor: [
                  'rgb(6, 152, 201)',
                  'rgb(255, 193, 7)',
                  'rgb(248, 108, 107)',
                  'rgb(219, 242, 227)',
                  'rgb(14, 15, 15)'
                ],
            }],
    };
    var pie_store = pie_stores;
    this.pie_store=pie_store;
    this.setState({pie_store});
    stores.JobOrder.department={};
  });
  console.log(this.TodayDate);
  console.log(this.ToDate);
  }

  render() {
    const dateFormat = 'DD/MM/YYYY';
    var curr = new Date();
    var date = curr;
    var TodayDate = new Date(curr);
    this.TodayDate=moment(TodayDate).format("YYYY-MM-DD");
    this.CurrentDate=moment(date).format("DD/MM/YYYY");
    return (
      <div className="animated fadeIn" style={{marginTop:"30px"}}>
      <Row>
      <Col>
      <Card>
      <CardBody>
      <Row className="align-items-center">
        <Col col="12" xl className="mb-3 mb-xl-0">
         
        </Col>
        <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
        </Col>
        <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
        </Col>
        <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0" style={{textAlign:"right"}}>
        <label style={{width:"200px"}}>To Department</label>
        </Col>
        <Col col="6" sm="4" md="2" xl className="mb-3 mb-xl-0">
        <Select showSearch  placeholder="All Department" optionFilterProp="children" 
            onSearch={this.onSearch.bind(this)} onChange={this.onChange.bind(this)} filterOption={(input, option) =>
              option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0} style={{height:"100%",width:"200px"}}>
            <Option value='All'> All Department </Option>
            {this.ToDept.map(data =>  
            <Option key={data.Dept} value={data.Dept}>{data.Dept}</Option>  
            )}
        </Select>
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
        <button className="btn btn-primary" style={{backgroundColor:"#088DA5",color:"white"}} onClick={this.GetComplaintDetailsCount.bind(this)}>Search</button>
        </Col>

      </Row>
      </CardBody>
      </Card>
      </Col>
      </Row>

      <Row>
      <Col xs="12" sm="6" lg="2" style={{textAlign:"center"}}>
        <Card className="text-white bg-primary" style={{width:"220px"}}>
          <CardBody className="pb-0">
            <div className="text-value">Order Recieved</div>
          </CardBody>
          <div className="chart-wrapper mx-3" style={{ height: '70px', }}>
          <div className="text-value"><a href="#/joborder"><label style={{color:"white"}}>{this.NewComplaintCount}</label></a></div>
          </div>
        </Card>
      </Col>

      <Col xs="12" sm="6" lg="2" style={{textAlign:"center"}}>
        <Card className="text-white bg-warning" style={{width:"220px",marginLeft:"50px"}}>
          <CardBody className="pb-0">
            <div className="text-value">Acknowledged</div>
          </CardBody>
          <div className="chart-wrapper mx-3" style={{ height: '70px' }}>
          <div className="text-value"><a href="#/joborder"><label style={{color:"white"}}>{this.AcknowledgementCount}</label></a></div>
          </div>
        </Card>
      </Col>

      <Col xs="12" sm="6" lg="2" style={{textAlign:"center"}}>
        <Card className="text-white bg-danger" style={{width:"220px",marginLeft:"100px"}}>
          <CardBody className="pb-0">
            <div className="text-value">Order Pending</div>
          </CardBody>
          <div className="chart-wrapper mx-3" style={{ height: '70px' }}>
          <div className="text-value"><a href="#/joborder"><label style={{color:"white"}}>{this.PendingCount}</label></a></div>
          </div>
        </Card>
      </Col>

      <Col xs="12" sm="6" lg="2" style={{textAlign:"center"}}>
        <Card className="text-black alert-success fade show" style={{width:"220px",marginLeft:"150px"}}>
          <CardBody className="pb-0">
            <div className="text-value">Order Completed</div>
          </CardBody>
          <div className="chart-wrapper mx-3" style={{ height: '70px' }}>
          <div className="text-value"><a href="#/joborder"><label style={{color:"black"}}>{this.CompletedCount}</label></a></div>
          </div>
        </Card>
      </Col>

      <Col xs="12" sm="6" lg="2" style={{textAlign:"center"}}>
        <Card className="text-white bg-info" style={{width:"220px",marginLeft:"200px"}}>
          <CardBody className="pb-0">
            <div className="text-value">Order Closed</div>
          </CardBody>
          <div className="chart-wrapper mx-3" style={{ height: '70px' }}>
          <div className="text-value"><a href="#/joborder"><label style={{color:"white"}}>{this.ClosedCount}</label></a></div>
          </div>
        </Card>
      </Col>


    </Row>
    <CardColumns className="cols-2">
    <Card>
        <CardHeader>
          Pie Chart
          <div className="card-header-actions">
          </div>
        </CardHeader>
        <CardBody>
        <div className="card-body" style={{height:"400px"}}>
        <Pie data={this.pie_store} options={orderdatalabelpositions}/>
        </div>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          Bar Chart
          <div className="card-header-actions">
          </div>
        </CardHeader>
        <CardBody>
        <div className="card-body" style={{height:"400px"}}>
        <Bar data={this.pie_store} options={optionsBar}/>
        </div>
        </CardBody>
      </Card>         
      </CardColumns>
      </div>
    );
  }
}

export default Dashboard;
