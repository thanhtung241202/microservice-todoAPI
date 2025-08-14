import app from './source/app.js'
import dotenv from 'dotenv';

dotenv.config();
const PORT = process.env.PORT


app.listen(PORT, () => {
    console.log(`Port: ${PORT} is running`)
})