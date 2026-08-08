const dotenv = require('dotenv')
const path = rquire('path')

dotenv.config({path: path.join(__dirname, '../.env')})

//اعتبار سنجی متغیرهای ضروری
const requiredEnv=['PORT', 'MONGO_URI', 'JWT_SECRET', 'CLIENT_URL', 'NODE_ENV']
const missingEnv = requiredEnv.filter(key => !process.env[key])

if(missingEnv.length > 0){
    console.error(`متغیر های محیطی زید تعریف نشده اند. ${missingEnv.join(',')}`)
    process.exit(1)
}

module.exports = {
    port: process.env.PORT || 500,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
    nodeEnv: process.env.NODE_ENV || 'development'
}