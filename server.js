const express = require("express");
const PORT = 3000;
const app = express();

require("dotenv").config();

const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH;
const serviceId = process.env.SERVICE_ID;

const client = require('twilio')(accountSid, authToken);

client.verify.v2.services(serviceId)
.verifications 
.create({to: '+18645908123', channel: 'sms'})
.then (verification => console.log(verification.sid))
.then ();

app.get("/", (req, res) => { 
const code = req.query.code;    
const phone = process.env.TWILIO_PHONE;

    client.verify.v2
    .services(process.env.SERVICE_ID)
    .verificationChecks.create({ 
        to: phone,
        code: code,
    })
    .then((check) => { 
        if (check.status === "approved") { 
            res.send("Code verified! User is authenicated.");
        } else { 
            res.send("Code is incorrect");
        }
    })
    .catch((err) => { 
        console.error(err);
        res.status(500).send("Error verifying code");
    });
});

app.post("/sms", express.urlencoded({ extended: false }), (req, res) => {
     const incomingMsg = req.body.Body;
     const fromNumber = req.body.Body;

     console.log("Message From:", fromNumber);
     console.log("Message From:", incomingMsg);

     res.send("<Response></Response>");
})

app.listen(PORT, () => {
     console.log("Express server is listening");
})