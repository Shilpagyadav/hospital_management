const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shilpa@2004'
});

connection.connect(function(err) {
    if (err) throw err;
    console.log("Connected to MySQL");

    connection.query(
        "CREATE DATABASE IF NOT EXISTS hospital2",
        function(err, result) {
            if (err) throw err;
            console.log("Database created successfully or already exists.");
            console.log(result);

            connection.end();
        }
    );
});