 const express = require('express')
require('dotenv').config()
const PORT = process.env.PORT || 5555
require('./database/database');
const ratelimiter = require('./middleware/rateLimiter')
const userRouter = require('./routes/userRouter')
const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')
const cors = require('cors')


const app = express()
app.use(cors())
app.use(express.json())
app.use(ratelimiter)
app.use('/api/v1/user',userRouter);


const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Picker Web Application',
    version: '2.0.0',
    description:
      `This is a REST API application made with Express. It retrieves data from JSONPlaceholder.
       The base Url is:http://localhost:2025`,
    license: {
      name: 'Official Url',
      url: 'https://google.com',
    },
    contact: {
      name: 'JSONPlaceholder',
      url: 'https://jsonplaceholder.typicode.com',
    },
  },
  servers: [
    {
      url: 'https://pickerapp-rbdj.onrender.com',
      description: 'Development server',
    },
  ],
  security:[
  {
    bearerAuth:[]
  }
],

components: {
  securitySchemes:{
    bearerAuth:{
      type:'http',
      scheme:'bearer',
      bearerFormat:'JWT'
    }
  }
}
};




const options ={
    swaggerDefinition,
    apis:['./routes/*.js']
}
 const swaggerSpec = swaggerJsdoc(options)

 app.use('/api/v1/documentation', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
 app.use('/api/v1/user/documentation', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

//  api.use('/api/v2/documentations',swaggerUi.serve,swaggerUi.setup(swaggerSpec))

app.use((req,res,next)=>{
    res.status(404).json({
        message: 'Route not found'
    })
})


app.use((err,req,res,next)=>{
    if(err.name === 'MulterError'){
        return res.status(400).json({
            message:'file upload failed'
        })
    }
    if (err.name === 'JsonwebTokenError'){
        return res.status(400).json({
            message:'session expired,please login again'
        })
    }
    res.status(500).json({
        message:err.message
    })
})

const mongoose = require('mongoose')
mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log('connected to database')
    app.listen(PORT, () => {
    console.log(`app is running on port: ${PORT}`)
})
}).catch((err) => {
    console.log('error connecting to database', err.message)
})
