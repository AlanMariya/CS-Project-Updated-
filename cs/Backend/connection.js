const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://alanmariya001:alan001@cluster0.h5vof.mongodb.net/CSPlanner?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log('Connected!')
  })
  .catch((err) => console.log(err))