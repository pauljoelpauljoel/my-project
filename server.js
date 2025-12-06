const express = require('express');
const bodyParser = require('body-parser');

const cors = require('cors');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const FILE_NAME = 'quiz_results.xlsx';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files (index.html, etc.) from current directory

// Helper function to read/write Excel
const saveToExcel = (data) => {
    let workbook;
    let worksheet;

    // Check if file exists
    if (fs.existsSync(FILE_NAME)) {
        workbook = xlsx.readFile(FILE_NAME);
        worksheet = workbook.Sheets[workbook.SheetNames[0]];
    } else {
        workbook = xlsx.utils.book_new();
        worksheet = xlsx.utils.json_to_sheet([]);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Results');
    }

    const existingData = xlsx.utils.sheet_to_json(worksheet);
    existingData.push(data);

    const newWorksheet = xlsx.utils.json_to_sheet(existingData);
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;

    xlsx.writeFile(workbook, FILE_NAME);
};

// Endpoint to submit score
app.post('/submit-score', (req, res) => {
    const { name, regNo, score, total } = req.body;

    if (!name || !regNo) {
        return res.status(400).json({ error: 'Name and Register Number are required' });
    }

    const record = {
        Name: name,
        RegisterNumber: regNo,
        Score: score,
        Total: total,
        Percentage: ((score / total) * 100).toFixed(2) + '%',
        Date: new Date().toLocaleString()
    };

    try {
        saveToExcel(record);
        console.log(`Saved score for ${name} (${regNo})`);
        res.json({ message: 'Score saved successfully' });
    } catch (error) {
        console.error('Error saving to excel:', error);
        res.status(500).json({ error: 'Failed to save score' });
    }
});

// Endpoint to download results (Critical for Cloud Deployment)
app.get('/download-results', (req, res) => {
    // Password Protection
    const password = req.query.pass;
    if (password !== '123456789') {
        return res.status(403).send("<h1>Access Denied</h1><p>Incorrect or missing password.</p>");
    }

    if (fs.existsSync(FILE_NAME)) {
        res.download(path.join(__dirname, FILE_NAME), 'quiz_results.xlsx', (err) => {
            if (err) {
                console.error("Error downloading file:", err);
                res.status(500).send("Could not download file.");
            }
        });
    } else {
        res.status(404).send("No results found yet. (quiz_results.xlsx does not exist)");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`To let other devices connect, use http://YOUR_IP_ADDRESS:${PORT}`);
    console.log(`Download results at http://localhost:${PORT}/download-results`);
});
