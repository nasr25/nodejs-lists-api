const oracledb = require('oracledb');
require('dotenv').config();

// Oracle configuration
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectString: `${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_SERVICE_NAME}`
};

// Set Oracle client to use Thick mode (required for Windows)
// Make sure Oracle Instant Client is installed on the server
try {
  // For Windows, you may need to initialize the Oracle client
  // Uncomment the line below and set the path to your Oracle Instant Client
  // oracledb.initOracleClient({ libDir: 'C:\\instantclient_23_0' });
  
  oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
  oracledb.autoCommit = true;
} catch (err) {
  console.error('Error initializing Oracle Client:', err);
}

// Create connection pool
async function initialize() {
  try {
    await oracledb.createPool({
      user: dbConfig.user,
      password: dbConfig.password,
      connectString: dbConfig.connectString,
      poolMin: 2,
      poolMax: 10,
      poolIncrement: 2,
      poolTimeout: 60
    });
    console.log('Oracle connection pool created successfully');
  } catch (err) {
    console.error('Error creating Oracle connection pool:', err);
    throw err;
  }
}

// Close connection pool
async function close() {
  try {
    await oracledb.getPool().close(10);
    console.log('Oracle connection pool closed');
  } catch (err) {
    console.error('Error closing Oracle connection pool:', err);
    throw err;
  }
}

// Execute query
async function executeQuery(sql, binds = [], options = {}) {
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(sql, binds, options);
    return result;
  } catch (err) {
    console.error('Database query error:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

module.exports = {
  initialize,
  close,
  executeQuery
};
