import './src/config/env.config.js';
import app from './src/app.js';
import { dbConnect } from './src/config/db.config.js';

let PORT = process.env.PORT || 3000;

(() => {
    dbConnect()
        .then(() => {
            console.log('DATABASE CONNECTED');
            app.listen(PORT, () => {
                console.log(`SERVER IS RUNNING ON ${PORT} PORT`)
            })
        }).catch((err) => console.log('Error In DB CONNECTION: ', err))
})();