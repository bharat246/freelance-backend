const Review=require("../models/Review");

exports.addReview=async(req,res)=>{

try{

const review=await Review.create(req.body);

res.status(201).json(review);

}

catch(err){

res.status(500).json({
message:err.message
});

}

};

exports.getReviews=async(req,res)=>{

try{

const reviews=await Review.find()
.populate("client","name")
.populate("freelancer","name");

res.json(reviews);

}

catch(err){

res.status(500).json({
message:err.message
});

}

};