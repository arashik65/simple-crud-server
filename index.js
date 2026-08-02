const express = require("express");
const app = express();
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.6ygi0qf.mongodb.net/?appName=Cluster0";

const uri = `mongodb+srv://simpleCrudUser:jd3EcGvjqaoKIrA8@cluster0.6ygi0qf.mongodb.net/?appName=Cluster0`;

//simpleCrudUser
//jd3EcGvjqaoKIrA8

//mongodb+srv://<db_username>:<db_password>@cluster0.6ygi0qf.mongodb.net/?appName=Cluster0
//mongodb+srv://simpleCrudUser:jd3EcGvjqaoKIrA8@cluster0.6ygi0qf.mongodb.net/?appName=Cluster0

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

const run = async () => {
  try {
    await client.connect();

    //ekhanae mongodb documebtation e jeye --->client libeary --->then find document e jete hobe
    //data base er data pawar jonno

    const db = client.db("simpleCrud");
    const userCollection = db.collection("users");

    //users er modde traverse kore dekhbe data  gulla check korbe

    app.get("/users", async (req, res) => {
      const cursor = userCollection.find();

      //cursor er sob datar jonno to array used kora hoyse
      const result = await cursor.toArray();
      res.send(result);
    });




    //data id onujai pete cay tay get used kora hoyese


    app.get("/users/:id", async (req, res) => {
      // console.log(req.params);
      const id = req.params.id;
      const query ={
        _id: new ObjectId(id)
      }
      const user = await userCollection.findOne(query)
      console.log("user id", id);

      res.send(user);
    });

   app.post('/users',async(req,res)=>{
      const newUser = req.body;
      console.log('user to be inserted', newUser);
      const result =await userCollection.insertOne(newUser);
      res.send(result);
   })

   //data update korar jonno PATCH kora hosse jate field dhore change or update & edit kora jay

   app.patch('/users/:id',async(req,res)=>{
    const id = req.params.id; //id ta niye nilam
    const filter={
      _id:new ObjectId(id)
    }
    const modifiedUser=req.body;
    const updatedDocument={
      //ekhane set er modde kon kon field update modified korte hoy seta r ki 
        $set:{
           name:modifiedUser.name,
           email:modifiedUser.email,
           role:modifiedUser.role
        }
    }

    const result = await userCollection.updateOne(filter, updatedDocument);
    res.send(result);
   })





    //data base theke id delete korar jonno
     
    app.delete('/users/:id',async(req,res)=>{
        const id = req.params.id;
        const query={
          _id:new ObjectId(id)
        }
       const result=await userCollection.deleteOne(query);

       res.send(result);

    })

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    //await client.close();
  }
};
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("simple CRUD server is serving");
});
app.listen(port, () => {
  console.log(`simple CRUD is running on port ${port}`);
});

//ekhane try er shate catch or finally er je kono ekta  use korle hobe

// try{

// }
// catch(error){
//     console.error(error);
// }
// finally{

// }
