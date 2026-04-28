var attempts = 0;

const intervalid = setInterval(()=>{
    console.log("Attempt count" + attempts, "accessing: ", __filename);
    attempts +=1;

    if (attempts === 4){
      console.log("log in complete!");
      clearInterval(intervalid);
    }
},3000);

console.log("current file path: ", __filename);