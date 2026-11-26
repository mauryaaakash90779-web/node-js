const a = require('fs');
// a.writeFile("data.txt", "Hello, World!", (err,data)=>{
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("Data written to file");
//   }
// })


//  a.appendFile("data.txt", " akash", (err,data)=>{
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("Data appended to file");
//   }
// })


//  a.rename("data.txt", "one.txt", (err,data)=>{
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("Data renamed");
//   }
// })


//  a.readFile("one.txt", (err,data)=>{
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("Data read from file: ", data.toString());
//   }
// })


a.unlink("one.txt",(er,data)=>{
  if(er){
    throw er;
  }
  else(
    console.log("File deleted successfully")
  )
})