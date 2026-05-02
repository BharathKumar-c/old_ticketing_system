export default {
  items: [
    {
      name: 'Dashboard',
      url: '/dashboard',
      icon: 'icon-speedometer',
    },
    {
      name: 'Job Order',
      url: '/joborder',
      icon: 'fa fa-desktop',
    },
    {
      name: 'Master',
      url: '/base',
      icon: 'fa fa-home',
      children: [
        {
          name: 'Complaint Type',
          url: '/complainttypereport',
          icon: 'fa fa-plus-circle',
        }             
      ],
    },
  ],
};
