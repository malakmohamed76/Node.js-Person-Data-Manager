// Using terminal, create a code with Node.js: -
// 1- The user enters the data of 10 people (id,first name,last name, age and city)  //done
// 2- The user can view the data of all people or view the data of a specific person //done
// 3- The user can delete all people or delete a specific person //done
// 4- the user can view full name (first name + last name) and the city of each person //done


///////////////////1.add 10 person////////////////////////
const yargs=require("yargs");
const fs=require("fs");
const data=require("./data.js");

yargs.command({
    command:"add", 
    describe:"Add 10 person",
    builder:{
        id:{
            describe:" ID of the person",
            demandOption:true,
            type:"number",

        },
        fname:{
            describe:"The First Name of the person",
            demandOption:true,
            type:"string",
        },
        lname:{
            describe:"The Last Name of the person",
            demandOption:true,
            type:"string",
        },
        age:{
            describe:"The Age of the person",
             demandOption:true,
            type:"number",

        },
         city:{
            describe:"The City of the person",
            demandOption:true,
            type:"string",

        }


    },
    handler:(argv)=>{
        data.addperson(argv.id, argv.fname, argv.lname, argv.city, argv.age);
         
    }
})
// yargs.parse();

///////////////////////2.view data by id////////////////////////
yargs.command({
    command:"read",
    describe:"Read data of a specific person",
    builder:{
        id:{
            describe:" ID of the person",
            demandOption:true,
            type:"number",

        }

    },
    handler:(argv)=>{
        data.readData(argv.id);
    }
})

////////////////////////2.view all data////////////////////////
yargs.command({
    command:"readall",
    describe:"Read data of all people",

    handler:()=>{
        data.readAllData();;
    }
})

///////////////////////////3.delete data by id////////////////////////
yargs.command({
    command:"delete",
    describe:"Delete data of a specific person",
    builder:{
        id:{
            describe:" ID of the person",
            demandOption:true,
            type:"number",

        }

    },
    handler:(argv)=>{
        data.deletedData(argv.id);
    }
})

////////////////////////3.delete all data////////////////////////
yargs.command({
    command:"deleteall",
    describe:"Delete data of all people",

    handler:()=>{
        data.deletedAllData();
    }
})

/////////////////////4.list print to fname + lname and city/////////////////////
yargs.command({
    command:"list",
    describe:"List all persons with full name and city",

    handler:()=>{
        data.listDta();
    }
})



yargs.parse();



