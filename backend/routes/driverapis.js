import express from "express";
import fs from "fs";

// const app = express();

const router = express.Router()

// app.use(express.json());

export function apiKeyCheck (req,res,next) {
  const apiKey = req.headers["x-api-key"];

  if (apiKey !=="12345"){
    return res.status(403).json({message : "Invalid Api Key"});
  }

  next()
}

router.use(apiKeyCheck);

let drivers = [
  {
    id : 1,
    name : "Rahul Sharma",
    licenseNumber : "DL02635",
    experienceYears : 5
  },
  {
    id : 2,
    name : "Ankit Verma",
    licenseNumber : "MH14852",
    experienceYears : 3
  }
];

// app.use((req, res, next) => {
//   console.log("Incoming Request", req.method, req.url);
//   next();
// })

// function checkAdmin(req,res,next) {
//   const isAdmin = true;

//   if(!isAdmin) {
//     return res.status(403).json({message : "Access denied"});
//   }

//   next();
// }

// app.use((req,res,next) => {
//   req.requestTime = new Date().toISOString();
//   next();
// })



// function logger(req,res,next) {
//   // console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
//   // next();


//   // const method = req.method;
//   // const url = req.url;
//   // const timestamp = new Date().toISOString();
//   // const logMessage = `[${timestamp}] ${method} ${url}`

//   // console.log(logMessage);

//   // next();

//   const start = Date.now() ;
//   // console.log(req);

//   res.on("finish", () => {
//     const duration = Date.now() - start;
//     const host = req.host;
//     // console.log(host);
//     const timestamp = new Date().toISOString();
//     const logMessage = `[${timestamp}] ${req.method} ${req.url} | ${res.statusCode} | ${duration}sec | Host : ${host}`;

//     fs.appendFile("server.log", logMessage+"\n", (err) => {
//       if (err) {
//         console.log("Failed to write");
//       }
//     });
//     // console.log(logMessage);
//   });
//   next();
// }

// app.use(logger);



router.get("/api/drivers", (req,res) => {
  res.status(200).json(drivers);
})

router.get("/api/drivers/:id", (req,res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)){
    return res.status(400).json({message : "Invalid Driver ID"})
  }

  const driver = drivers.find(d => d.id === id);
  if (!driver) {
    return res.status(404).json({message : "Driver Not Found"})
  }

  res.status(200).json(driver);
})

router.post("/api/drivers", (req,res) => {
  const {name, licenseNumber,experienceYears} = req.body;

  if (!name || !licenseNumber || experienceYears === undefined) {
    return res.status(400).json({
      message : "All fields are requires"
    });
  }

  if(typeof name !== "string" || typeof licenseNumber !== "string" ||typeof experienceYears !== "number" ) {
    return res.status(400).json({message : "Invalid data Types"});
  }

  const duplicate = drivers.some (
    d => d.licenseNumber === licenseNumber
  );

  if(duplicate) {
    return res.status(400).json({message : "License already exists"});
  }


  const newDriver = {
    id : drivers.length+1,
    name,
    licenseNumber,
    experienceYears
  };
  drivers.push(newDriver);

  res.status(201).json(newDriver);
})

router.put("/api/drivers/:id", (req,res) => {

  const id = parseInt(req.params.id);

  if (isNaN(id)){
    return res.status(400).json({message : "Invalid Driver ID"})
  }

  const driver = drivers.find(d => d.id === id);
  if (!driver) {
    return res.status(404).json({message : "Driver Not Found"})
  }


  const {name, licenseNumber,experienceYears} = req.body;

  if (!name || !licenseNumber || experienceYears === undefined) {
    return res.status(400).json({
      message : "All fields are requires"
    });
  }

  if(typeof name !== "string" || typeof licenseNumber !== "string" ||typeof experienceYears !== "number" ) {
    return res.status(400).json({message : "Invalid data Types"});
  }



  const duplicate = drivers.some(
    d => d.licenseNumber === licenseNumber && d.id !== id
  );

  if(duplicate) {
    return res.status(400).json({message : "License already exists"});
  }


  driver.name = name;
  driver.licenseNumber = licenseNumber;
  driver.experienceYears = experienceYears;

  res.status(201).json(driver);
})

router.delete("/api/drivers/:id", (req,res) => {
  const id = parseInt(req.params.id);

  if(isNaN(id)) {
    return res.status(400).json({message : "Invalid driver id"});
  }

  const driverExists = drivers.some(d => d.id === id);
  if (!driverExists) {
    return res.status(400).json({message : "Driver Not Found"});
  }

  const deletedDriver = drivers.find(d => d.id === id);


  drivers = drivers.filter(d => d.id !== id);
  res.status(200).json({deletedData: deletedDriver, message : "Driver deleted successfully"})

  // res.status(204).json({message: "user deleted successfully"})

})

router.get("/api/time", (req,res) => {
  res.json({
    time : req.requestTime
  });
});

export default router;

