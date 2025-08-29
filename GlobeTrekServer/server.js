/**
 * Travel Agency Server
 * A comprehensive backend server for managing travel packages, users, and tour guides
 * Built with Express.js, MySQL, and Google Gemini AI integration
 * 
 * @author Travel Agency Team
 * @version 2.0.0
 */

// ============================================================================
// REQUIRED DEPENDENCIES AND IMPORTS
// ============================================================================
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// ============================================================================
// SERVER CONFIGURATION
// ============================================================================
const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================================
// MIDDLEWARE CONFIGURATION
// ============================================================================
app.use(cors());                    // Enable CORS for cross-origin requests
app.use(express.json());            // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies

// ============================================================================
// DATABASE CONFIGURATION
// ============================================================================
const db = mysql.createConnection({
    host: "localhost",
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: "project01"
});

// Database connection verification
db.connect((error) => {
    if (error) {
        console.error("❌ Database connection failed:", error.stack);
        process.exit(1); // Exit process if database connection fails
    } else {
        console.log("✅ Successfully connected to MySQL database");
    }
});

// ============================================================================
// GOOGLE GEMINI AI CONFIGURATION
// ============================================================================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Generate a secure hash for passwords
 * @param {string} password - Plain text password
 * @returns {Promise<string>} - Hashed password
 */
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};

/**
 * Standard error response handler
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Object} error - Error object for logging
 */
const sendErrorResponse = (res, statusCode, message, error = null) => {
    if (error) {
        console.error(`❌ ${message}:`, error);
    }
    res.status(statusCode).json({
        success: false,
        message: message,
        timestamp: new Date().toISOString()
    });
};

/**
 * Standard success response handler
 * @param {Object} res - Express response object
 * @param {Object} data - Response data
 * @param {string} message - Success message
 */
const sendSuccessResponse = (res, data, message = "Operation successful") => {
    res.json({
        success: true,
        message: message,
        data: data,
        timestamp: new Date().toISOString()
    });
};

// ============================================================================
// ROUTE HANDLERS - CORE ENDPOINTS
// ============================================================================

/**
 * Health check endpoint
 * GET / - Server status verification
 */
app.get('/', (req, res) => {
    res.json({
        message: "🚀 Travel Agency Server is running successfully!",
        status: "active",
        timestamp: new Date().toISOString(),
        version: "2.0.0"
    });
});

// ============================================================================
// USER MANAGEMENT ENDPOINTS
// ============================================================================

/**
 * Get all users
 * GET /user_info - Retrieve all user information
 */
app.get("/user_info", (req, res) => {
    const sql = "SELECT id, name, email, number, gender, role, created_at FROM user_info";
    
    db.query(sql, (err, data) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to fetch user information", err);
        }
        sendSuccessResponse(res, data, "User information retrieved successfully");
    });
});

/**
 * Create new user
 * POST /user_info - Register a new user with encrypted password
 */
app.post('/user_info', async (req, res) => {
    try {
        const { name, email, number, gender, role, password } = req.body;
        
        // Input validation
        if (!name || !email || !password) {
            return sendErrorResponse(res, 400, "Name, email, and password are required");
        }
        
        // Hash the password
        const hashedPassword = await hashPassword(password);
        
        // Insert user into database
        const sql = "INSERT INTO user_info (name, email, number, gender, role, password) VALUES (?, ?, ?, ?, ?, ?)";
        const values = [name, email, number, gender, role, hashedPassword];
        
        db.query(sql, values, (err, result) => {
            if (err) {
                return sendErrorResponse(res, 500, "Failed to create user", err);
            }
            
            sendSuccessResponse(res, {
                userId: result.insertId,
                message: "User created successfully"
            }, "User registration successful");
        });
        
    } catch (error) {
        sendErrorResponse(res, 500, "Internal server error during user creation", error);
    }
});

/**
 * Delete user
 * DELETE /user_info/:id - Remove a user by ID
 */
app.delete('/user_info/:id', (req, res) => {
    const userId = req.params.id;
    
    const sql = 'DELETE FROM user_info WHERE id = ?';
    db.query(sql, [userId], (err, result) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to delete user", err);
        }
        
        if (result.affectedRows === 0) {
            return sendErrorResponse(res, 404, "User not found");
        }
        
        sendSuccessResponse(res, {
            deletedCount: result.affectedRows,
            message: "User deleted successfully"
        }, "User deletion successful");
    });
});

// ============================================================================
// TOUR GUIDE MANAGEMENT ENDPOINTS
// ============================================================================

/**
 * Get all tour guides
 * GET /tour_guide_info - Retrieve all tour guide information
 */
app.get("/tour_guide_info", (req, res) => {
    const sql = "SELECT * FROM tour_guide_info";
    
    db.query(sql, (err, data) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to fetch tour guide information", err);
        }
        sendSuccessResponse(res, data, "Tour guide information retrieved successfully");
    });
});

// ============================================================================
// PACKAGE MANAGEMENT ENDPOINTS
// ============================================================================

/**
 * Get all travel packages
 * GET /package - Retrieve all available travel packages
 */
app.get("/package", (req, res) => {
    const sql = "SELECT * FROM package";
    
    db.query(sql, (err, data) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to fetch package information", err);
        }
        sendSuccessResponse(res, data, "Package information retrieved successfully");
    });
});

/**
 * Get specific package details
 * GET /package_details/:p_id - Retrieve details of a specific package
 */
app.get('/package_details/:p_id', (req, res) => {
    const packageId = req.params.p_id;
    const sql = 'SELECT * FROM package WHERE p_id = ?';
    
    db.query(sql, [packageId], (err, result) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to fetch package details", err);
        }
        
        if (result.length === 0) {
            return sendErrorResponse(res, 404, "Package not found");
        }
        
        sendSuccessResponse(res, result[0], "Package details retrieved successfully");
    });
});

/**
 * Create new travel package
 * POST /package - Add a new travel package to the system
 */
app.post('/package', async (req, res) => {
    try {
        const {
            name, a_id, g_id, category, season, duration,
            cost, location, description, emergency, photo
        } = req.body;
        
        // Input validation
        if (!name || !description || !cost) {
            return sendErrorResponse(res, 400, "Package name, description, and cost are required");
        }
        
        const sql = `INSERT INTO package (name, description, a_id, g_id, category, season, 
                     duration, cost, location, emergency, photo) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const values = [name, description, a_id, g_id, category, season, duration, cost, location, emergency, photo];
        
        db.query(sql, values, (err, result) => {
            if (err) {
                return sendErrorResponse(res, 500, "Failed to create package", err);
            }
            
            sendSuccessResponse(res, {
                packageId: result.insertId,
                message: "Package created successfully"
            }, "Package creation successful");
        });
        
    } catch (error) {
        sendErrorResponse(res, 500, "Internal server error during package creation", error);
    }
});

/**
 * Update existing package
 * PUT /updated_package/:p_id - Modify package information
 */
app.put('/updated_package/:p_id', async (req, res) => {
    try {
        const packageId = req.params.p_id;
        const {
            name, a_id, g_id, category, season, duration,
            cost, location, description, emergency, photo
        } = req.body;
        
        const sql = `UPDATE package SET name = ?, a_id = ?, g_id = ?, category = ?, 
                     season = ?, duration = ?, cost = ?, location = ?, description = ?, 
                     emergency = ?, photo = ? WHERE p_id = ?`;
        const values = [name, a_id, g_id, category, season, duration, cost, location, description, emergency, photo, packageId];
        
        db.query(sql, values, (err, result) => {
            if (err) {
                return sendErrorResponse(res, 500, "Failed to update package", err);
            }
            
            if (result.affectedRows === 0) {
                return sendErrorResponse(res, 404, "Package not found");
            }
            
            sendSuccessResponse(res, {
                packageId: packageId,
                message: "Package updated successfully"
            }, "Package update successful");
        });
        
    } catch (error) {
        sendErrorResponse(res, 500, "Internal server error during package update", error);
    }
});

/**
 * Delete package
 * DELETE /delete_package/:p_id - Remove a package from the system
 */
app.delete('/delete_package/:p_id', (req, res) => {
    const packageId = req.params.p_id;
    
    const sql = 'DELETE FROM package WHERE p_id = ?';
    db.query(sql, [packageId], (err, result) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to delete package", err);
        }
        
        if (result.affectedRows === 0) {
            return sendErrorResponse(res, 404, "Package not found");
        }
        
        sendSuccessResponse(res, {
            deletedCount: result.affectedRows,
            message: "Package deleted successfully"
        }, "Package deletion successful");
    });
});

/**
 * Get package for update (form data)
 * GET /update_package/:p_id - Retrieve package data for editing
 */
app.get('/update_package/:p_id', (req, res) => {
    const packageId = req.params.p_id;
    const sql = 'SELECT * FROM package WHERE p_id = ?';
    
    db.query(sql, [packageId], (err, result) => {
        if (err) {
            return sendErrorResponse(res, 500, "Failed to fetch package for update", err);
        }
        
        if (result.length === 0) {
            return sendErrorResponse(res, 404, "Package not found");
        }
        
        sendSuccessResponse(res, result[0], "Package data retrieved for update");
    });
});

// ============================================================================
// SEARCH AND FILTERING ENDPOINTS
// ============================================================================

/**
 * Search packages by season
 * POST /search - Find packages based on seasonal criteria
 */
app.post('/search', (req, res) => {
    const { season } = req.body;
    
    if (!season) {
        return sendErrorResponse(res, 400, "Season parameter is required for search");
    }
    
    const sql = 'SELECT * FROM package WHERE season = ?';
    db.query(sql, [season], (err, results) => {
        if (err) {
            return sendErrorResponse(res, 500, "Search operation failed", err);
        }
        
        sendSuccessResponse(res, results, `Found ${results.length} packages for ${season} season`);
    });
});

// ============================================================================
// AI INTEGRATION ENDPOINTS
// ============================================================================

/**
 * AI Story Generation Form
 * GET /prompt - Display form for AI content generation
 */
app.get("/prompt", (req, res) => {
    const form = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>AI Story Generator</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .container { max-width: 600px; margin: 0 auto; }
            textarea { width: 100%; height: 100px; margin: 10px 0; padding: 10px; }
            button { padding: 10px 20px; background: #007bff; color: white; border: none; cursor: pointer; }
            button:hover { background: #0056b3; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>🤖 AI Story Generator</h2>
            <form method="POST" action="/prompt">
                <textarea name="prompt" placeholder="Enter your story prompt here..." required></textarea>
                <br>
                <button type="submit">Generate Story</button>
            </form>
        </div>
    </body>
    </html>`;
    
    res.send(form);
});

/**
 * AI Content Generation
 * POST /prompt - Generate AI content based on user prompt
 */
app.post("/prompt", async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return sendErrorResponse(res, 400, "Prompt is required for AI generation");
        }
        
        // Generate content using Google Gemini AI
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const generatedText = response.text();
        
        sendSuccessResponse(res, {
            prompt: prompt,
            generatedContent: generatedText
        }, "AI content generated successfully");
        
    } catch (error) {
        sendErrorResponse(res, 500, "AI content generation failed", error);
    }
});

// ============================================================================
// ERROR HANDLING MIDDLEWARE
// ============================================================================

// 404 handler for undefined routes
app.use('*', (req, res) => {
    sendErrorResponse(res, 404, `Route ${req.originalUrl} not found`);
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('❌ Unhandled error:', error);
    sendErrorResponse(res, 500, "Internal server error", error);
});

// ============================================================================
// SERVER INITIALIZATION
// ============================================================================

app.listen(PORT, () => {
    console.log(`🚀 Travel Agency Server is running on port ${PORT}`);
    console.log(`📱 Server URL: http://localhost:${PORT}`);
    console.log(`🔍 Health Check: http://localhost:${PORT}/`);
    console.log(`⏰ Started at: ${new Date().toISOString()}`);
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully...');
    db.end((err) => {
        if (err) {
            console.error('❌ Error closing database connection:', err);
        } else {
            console.log('✅ Database connection closed');
        }
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received, shutting down gracefully...');
    db.end((err) => {
        if (err) {
            console.error('❌ Error closing database connection:', err);
        } else {
            console.log('✅ Database connection closed');
        }
        process.exit(0);
    });
});
