import fs from "fs";

export function logger(req,res,next) {
  // console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  // next();


  // const method = req.method;
  // const url = req.url;
  // const timestamp = new Date().toISOString();
  // const logMessage = `[${timestamp}] ${method} ${url}`

  // console.log(logMessage);

  // next();

  const start = Date.now() ;
  // console.log(req);

  res.on("finish", () => {
    const duration = Date.now() - start;
    const host = req.host;
    // console.log(host);
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${req.method} ${req.url} | ${res.statusCode} | ${duration}sec | Host : ${host}`;

    fs.appendFile("server.log", logMessage+"\n", (err) => {
      if (err) {
        console.log("Failed to write");
      }
    });
    // console.log(logMessage);
  });
  next();
}

