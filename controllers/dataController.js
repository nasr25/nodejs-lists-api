const db = require('../config/database');

// Controller to get data from Oracle view
exports.getData = async (req, res) => {
  try {
    // Replace 'YOUR_VIEW_NAME' with your actual Oracle view name
    // The view should have columns: NAME and STATUS
    const sql = `SELECT NAME, STATUS FROM YOUR_VIEW_NAME ORDER BY NAME`;
    
    const result = await db.executeQuery(sql);
    
    // Return the data
    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
    
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching data from database',
      error: error.message
    });
  }
};
