import React from 'react';

const Dashboard = React.lazy(() => import('./views/Dashboard'));
const JobOrder = React.lazy(() => import('./views/JobOrder/JobOrder'));
const Dept = React.lazy(() => import('./views/Dept/Dept'));
const SubDept = React.lazy(() => import('./views/SubDept/SubDept'));
const JobOrderCreation = React.lazy(() => import('./views/JobOrderCreation/JobOrderCreation'));
const JobOrderUpdation = React.lazy(() => import('./views/JobOrderUpdate/JobOrderUpdate'));
const JobOrderReport = React.lazy(() => import('./views/JobOrderReport/JobOrderReport'));
const ComplaintType = React.lazy(() => import('./views/ComplaintType/ComplaintType'));
const ComplaintTypeReport = React.lazy(() => import('./views/ComplaintTypeReport/ComplaintTypeReport'));
const JobOrder_New = React.lazy(() => import('./views/JobOrder_New/JobOrder_New'));
const JobOrder_Complete = React.lazy(() => import('./views/JobOrder_Complete/JobOrder_Complete'));
const JobOrder_Acknowledge = React.lazy(() => import('./views/JobOrder_Acknowledge/JobOrder_Acknowledge'));
const JobOrder_Close = React.lazy(() => import('./views/JobOrder_Close/JobOrder_Close'));


// https://github.com/ReactTraining/react-router/tree/master/packages/react-router-config
const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/joborder', exact: true, name: 'Job Order Creation', component: JobOrder },
  { path: '/dept', exact: true, name: 'Department Addition', component: Dept },
  { path: '/subdept', exact: true, name: 'Sub Department Addition', component: SubDept },
  { path: '/jobordercreation', exact: true, name: 'Job Order Creation', component: JobOrderCreation },
  { path: '/joborderupdation', exact: true, name: 'Job Order Creation', component: JobOrderUpdation },
  { path: '/report', exact: true, name: 'Job Order Report', component: JobOrderReport },
  { path: '/complainttype', exact: true, name: 'Complaint Type', component: ComplaintType },
  { path: '/complainttypereport', exact: true, name: 'Complaint Type', component: ComplaintTypeReport },
  { path: '/JobOrder_New', exact: true, name: 'JobOrder_New', component: JobOrder_New },
  { path: '/JobOrder_Complete', exact: true, name: 'JobOrder_Complete', component: JobOrder_Complete },
  { path: '/JobOrder_Acknowledge', exact: true, name: 'JobOrder_Acknowledge', component: JobOrder_Acknowledge },
  { path: '/JobOrder_Close', exact: true, name: 'JobOrder_Close', component: JobOrder_Close },
];

export default routes;