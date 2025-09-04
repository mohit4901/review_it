require('dotenv').config()
const app = require ('./src/app');








app.listen(3000, () => { 
    console.log('server is running on http://localhost:3000')
}) //ye server start karne ke liye hota h listen and the { server is running on } callback chlega jab server start hoga and requests lene ko tyar hoga. 


// hum server ko check kr skte hain postman pe bhi. waha leke jake apne localhost ko.