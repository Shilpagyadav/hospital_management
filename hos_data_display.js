const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shilpa@2004',
    database: 'hospital12'
});

connection.connect(function(err) {
    if (err) throw err;

    console.log("Connected to MySQL");

    connection.query("SELECT * FROM patient;", function(err, result) {
        if (err) throw err;
        console.log("Patient Table:");
        console.log(result);

        connection.query("SELECT * FROM staff;", function(err, result) {
            if (err) throw err;
            console.log("Staff Table:");
            console.log(result);

            connection.query("SELECT * FROM doctor;", function(err, result) {
                if (err) throw err;
                console.log("Doctor Table:");
                console.log(result);

                connection.end();
            });
        });
    });
});

module.exports = connection;