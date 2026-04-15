const mongoose = require('mongoose');

const databaseConnection = () => {
    mongoose.connect(process.env.DB)
        .then((data) => {
            console.log(`Database connected successfully at server ${data.connection.host}`);
        })
        .catch((err) => {
            console.error(`Database connection failed: ${err.message}`);
            process.exit(1);
        });
};

module.exports = databaseConnection;