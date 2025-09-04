const aiService= require("../services/ai.service")

module.exports.getReview = async (req,res)=> {
  
    const code = req.body.code;  //ye pura ek controller bana hai get response ka
    // if hum rest api ke hisab se req.body ka use krte hain to humko app.use(express.json()) use krna hota h 

    if(!code){
        return res.status(400).send("Prompt is required")
    }
    const response = await aiService(code);

    res.send(response);

}

// ai services me humne require kiya ai.service ko basically jo user prompt dega usko cuz vo ai services me hai and vo yaha controller me aayyega 


