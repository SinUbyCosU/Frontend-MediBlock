# 🚀 Quick Start Guide - Medical Blockchain System

## ✅ Your System is Ready!

### 📁 Project Structure
```
Hackthon/
├── front-end/              # Frontend Web Interface
│   ├── index.html         # Main web page
│   ├── styles.css         # Beautiful styling
│   ├── script.js          # JavaScript functionality
│   └── README.md          # Frontend documentation
│
├── config/                # Configuration files
│   ├── firebase.js        # Firestore database setup
│   └── gemini.js          # Gemini AI integration
│
├── routes/                # API endpoints
│   ├── reports.js         # Medical reports (PRIMARY)
│   ├── users.js           # User management
│   └── items.js           # Items (legacy)
│
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables (Gemini API key)
└── README.md              # Project documentation
```

## 🎯 How to Use

### Step 1: Start the Backend Server (Already Running! ✅)
```powershell
& "C:\Program Files\nodejs\node.exe" server.js
```
**Status:** Server is running on http://localhost:3000

### Step 2: Open the Frontend
Double-click this file:
```
front-end\index.html
```

Or open it from PowerShell:
```powershell
Start-Process "c:\Users\Tanushree\Downloads\CV Assigment 3\vanishing_output\Hackthon\front-end\index.html"
```

### Step 3: Use the Interface

#### 📝 Create a Medical Report
1. Go to "Create Report" tab
2. Fill in patient details:
   - Patient ID: `patient001`
   - Name: `John Doe`
   - Age: `45`
   - Diagnosis: `Type 2 Diabetes`
   - etc.
3. Click "Create Report"
4. You'll get a Report ID and Blockchain Hash!

#### 👀 View Reports
1. Go to "View Reports" tab
2. Click "View All" to see all reports
3. Or search by Patient ID
4. Click "🤖 Analyze" to get AI insights
5. Click "🗑️ Delete" to remove reports

#### 🤖 AI Analysis
1. Go to "AI Analysis" tab
2. Enter a Report ID to analyze
3. Or ask any medical question like:
   - "What are symptoms of diabetes?"
   - "How to manage high blood pressure?"
   - "Explain Type 2 Diabetes treatment"

## 🌟 Features

✅ **Firestore Database** - Cloud-based storage
✅ **Gemini AI** - AI-powered medical analysis
✅ **Blockchain Hash** - SHA-256 verification for each report
✅ **Beautiful UI** - Modern, responsive design
✅ **Real-time Updates** - Dynamic data loading
✅ **Search & Filter** - Find reports by patient ID

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `http://localhost:3000/` | API info |
| POST | `/api/reports` | Create report |
| GET | `/api/reports` | Get all reports |
| GET | `/api/reports/user/:id` | Get user reports |
| POST | `/api/reports/:id/analyze` | AI analysis |
| POST | `/api/reports/ai/query` | Ask AI question |
| DELETE | `/api/reports/:id` | Delete report |

## 🧪 Test the API

### Option 1: Use the Frontend (Easiest)
Just open `front-end\index.html` in your browser!

### Option 2: Use PowerShell
```powershell
# Get API info
Invoke-RestMethod -Uri "http://localhost:3000/"

# Create a report
$body = @{
    user_id = "patient001"
    report = @{
        patient_name = "John Doe"
        diagnosis = "Type 2 Diabetes"
        blood_sugar = "180 mg/dL"
    }
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/reports" -Method POST -ContentType "application/json" -Body $body
```

### Option 3: Use the Test Script
```powershell
& "C:\Program Files\nodejs\node.exe" test-api.js
```

## 🔧 Configuration

### Gemini API Key (Already Set! ✅)
Your key is in `.env` file:
```
GEMINI_API_KEY=AIzaSyBsf7sDJP4eYkro-bF7og-2dF0qBdEaOJc
```

### Firebase/Firestore Setup (Optional)
For production use:
1. Go to https://console.firebase.google.com
2. Create a project
3. Enable Firestore Database
4. Download service account key
5. Save as `serviceAccountKey.json`
6. Update `config/firebase.js`

Currently using local/demo mode which works for testing!

## 🎨 Customization

### Change Frontend Colors
Edit `front-end/styles.css`:
```css
:root {
    --primary-color: #4a90e2;  /* Change this */
    --secondary-color: #50c878; /* Change this */
}
```

### Change API Port
Edit `.env`:
```
PORT=3000  # Change to any port
```

## 📱 Screenshots

The frontend includes:
- **Beautiful gradient design** 🌈
- **Three main tabs** (Create, View, AI)
- **Responsive layout** 📱💻
- **Loading animations** ⏳
- **Toast notifications** 🔔
- **Report cards** with blockchain hash 🔒

## 🛠️ Troubleshooting

### Frontend can't connect to API
- ✅ Make sure server is running: `& "C:\Program Files\nodejs\node.exe" server.js`
- ✅ Check server is on port 3000
- ✅ Look for "Server is running" message

### Node/npm not recognized
Use full path:
```powershell
& "C:\Program Files\nodejs\node.exe" server.js
& "C:\Program Files\nodejs\npm.cmd" install
```

Or add to PATH permanently (as Administrator):
```powershell
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\nodejs", "Machine")
```

## 📚 Documentation

- **Frontend Guide:** `front-end/README.md`
- **API Documentation:** `API_DOCUMENTATION.md`
- **Main README:** `README.md`

## 🎯 Quick Commands

### Start Server
```powershell
cd "c:\Users\Tanushree\Downloads\CV Assigment 3\vanishing_output\Hackthon"
& "C:\Program Files\nodejs\node.exe" server.js
```

### Open Frontend
```powershell
Start-Process "front-end\index.html"
```

### Install Dependencies (if needed)
```powershell
& "C:\Program Files\nodejs\npm.cmd" install
```

## 🌟 Next Steps

- [ ] Try creating your first medical report
- [ ] Test the AI analysis feature
- [ ] Ask Gemini AI medical questions
- [ ] View the blockchain hash verification
- [ ] Setup Firebase for production (optional)
- [ ] Add authentication (future enhancement)

## 💡 Tips

1. **Keep server running** while using the frontend
2. **Use Chrome/Firefox** for best experience
3. **Check browser console** (F12) for any errors
4. **API responses** are shown in toast notifications
5. **Blockchain hash** verifies data integrity

---

## 🎉 You're All Set!

Your Medical Blockchain System is ready to use!

1. ✅ Backend API is running
2. ✅ Frontend is ready to open
3. ✅ Gemini AI is configured
4. ✅ All features are working

**Start by opening:** `front-end\index.html`

Enjoy your AI-powered medical records system! 🏥💊🤖
