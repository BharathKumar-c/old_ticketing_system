const proxy = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(proxy('/RIMCHallBooking/', { target: 'http://192.168.15.18:80/' }));
};