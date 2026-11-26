const http = require("http");
const fs = require("fs");
const app = http.createServer((req, res) => {
  if (req.url == "/") {
    fs.readFile("index.html", (err, data) => {
      if(err){
        throw err;
      }
      else{
        res.end(data);
      }
    });
  } else if(req.url == "/about") {
    res.end("<i>Hello from About page</i>");
  } else {
    res.end("<b>Hello from Other page</b>");
  }
});

const port = 3000;

app.listen(port, () => {
  console.log("Server is running on port http://localhost:3000");
});
