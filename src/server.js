import express from 'express';
import  crudRoute from '../src/routes/crud.route.js';
const app = express();
import { dbConnection} from './configs/db.config.js';
import { Crud } from './models/crud.model.js';
import { sequelizeErrorHandler } from './middleware/errorHandler.js';
import  cors  from 'cors';



app.use(cors())


// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));





app.use('/api/crud',crudRoute);


//Model synchronization
await Crud.sync()

//error handing middleware 
app.use(sequelizeErrorHandler);



app.listen(3000,()=>{
    console.log("Server is running on port 3000");
    dbConnection();
})

