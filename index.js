const express = require("express");
const app = express();
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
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

    //users er modde traverse kore dekhbe data gulla

    app.get("/users", async (req, res) => {
      const cursor = userCollection.find();

      //cursor er sob datar jonno to array used kora hoyse
      const result = await cursor.toArray();
      res.send(result);
    });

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
