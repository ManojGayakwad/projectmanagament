import express from "express";
import cors from 'cors';

const app = express();

// Basic Configurations
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true, limit:"16kb"})); // Excel Encoded like spaces, % or more
app.use(express.static("public")); // Read Public file on web

// Cors Configuration
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials:true,
    methods:["GET","POST","PUT","DELETE","OPTIONS"],
    allowedHeaders:["Content-Type", "Authorization"],    
}))

// import routes
import healthCheckRouter  from "./routes/healthCheck.routes.js";

app.use("/api/v1/healthcheck", healthCheckRouter);


app.get('/', (req, res) => { 
    res.send('Hello World!');
});


export default app;