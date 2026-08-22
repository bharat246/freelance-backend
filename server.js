const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");
const reviewRoutes=require("./routes/reviewRoutes");
const contractRoutes=require("./routes/contractRoutes");
const adminRoutes = require("./routes/adminRoutes");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/contracts",require("./routes/contractRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin", adminRoutes);

app.get("/", (req,res)=>{
   res.send("API Running");
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
   console.log(`Server Running on ${PORT}`);
});