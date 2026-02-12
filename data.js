///////////10 person data//////////////////////
const fs=require("fs");

const addperson=( id,fname, lname, city, age)=>{
    const allDta=loadInfo();

    const duplicatedData=allDta.filter((obj)=>{   
        return obj.id===id;
    })
    if(duplicatedData.length==0){
 
       if(allDta.length>=10){
        console.log(" you cannot add more than 10 persons");
          return;
         }
       allDta.push({
          id:id,
        fname:fname,
        lname:lname,
        city:city,
        age:age,
      
    })
    saveData(allDta);

    console.log("person added successfully");

   

    }else{
        console.log("ERROR DUPLICATED DATA ");
    }
}

/////////////////////2.view dta by id///////////////
const readData=(id)=>{
     const allDta=loadInfo();
     const itemNeeded=allDta.find((obj)=>{
        return obj.id===id;

     })
     if(itemNeeded){ 
        console.log(itemNeeded);
     }else{
        console.log("ID Needed not found");

     }
}

///////////////////2.view all data/////////////////
const readAllData=()=>{
     const allDta=loadInfo();

if (allDta.length === 0) {
    console.log("No data found");
    return;
  }
     allDta.forEach((obj)=>{
        console.log(obj);
     })

}

/////////////////////3.delete data by id//////////////////////////
const deletedData=(id)=>{
      const allDta=loadInfo();
      const dataTokeep=allDta.filter((obj)=>{
        return obj.id !==id;

      })
      console.log(dataTokeep);
      saveData(dataTokeep);  

}
/////////////////////////////3.delete all data////////////////////////

const deletedAllData=()=>{
      const allDta=loadInfo();
      const dataTokeep=[];
      console.log("All data deleted successfully");
      console.log(dataTokeep);
  
      saveData(dataTokeep);  

}


///////////////////4.list print to fname + lname and city/////////////////////
const listDta=()=>{
     const allDta=loadInfo();
     allDta.forEach((obj) => {
        console.log("("+obj.fname, obj.lname+") and "+ obj.city);
        
     });
}

/////////////////////////////////////////
const loadInfo=()=>{    
    try{
     const datajson=fs.readFileSync("data.json").toString();
    return JSON.parse(datajson);
    }catch{  
        return []; 
    }
   
}
////////////////////////////
const saveData=(allDta)=>{ 
    const allDtajson=JSON.stringify(allDta);
    fs.writeFileSync("data.json", allDtajson);
}



//////////////////////////////////////////////
module.exports={
    addperson,
     readData,
    readAllData,
    deletedData,
    deletedAllData,
    listDta,
}