// Example test file to demonstrate API usage
// Run this after starting the server: node test-api.js

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Medical Blockchain API...\n');

  try {
    // Test 1: Get API Info
    console.log('1️⃣ Testing root endpoint...');
    const rootResponse = await fetch(BASE_URL);
    const rootData = await rootResponse.json();
    console.log('✅ API Info:', rootData.message);
    console.log('Features:', rootData.features);
    console.log('');

    // Test 2: Create a medical report
    console.log('2️⃣ Creating a medical report...');
    const createResponse = await fetch(`${BASE_URL}/api/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: 'patient001',
        report: {
          patient_name: 'John Doe',
          age: 45,
          gender: 'Male',
          diagnosis: 'Type 2 Diabetes',
          symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue'],
          medications: ['Metformin 500mg'],
          blood_pressure: '130/85',
          blood_sugar: '180 mg/dL',
          doctor: 'Dr. Sarah Smith',
          visit_date: '2025-10-25',
          notes: 'Patient advised to monitor blood sugar levels regularly'
        }
      })
    });
    const createData = await createResponse.json();
    console.log('✅ Report created:', createData.data.id);
    console.log('Blockchain Hash:', createData.data.blockchain_hash.substring(0, 16) + '...');
    console.log('');

    const reportId = createData.data.id;

    // Test 3: Get all reports
    console.log('3️⃣ Fetching all reports...');
    const allReportsResponse = await fetch(`${BASE_URL}/api/reports`);
    const allReportsData = await allReportsResponse.json();
    console.log(`✅ Total reports: ${allReportsData.count}`);
    console.log('');

    // Test 4: Get reports by user
    console.log('4️⃣ Fetching reports for user patient001...');
    const userReportsResponse = await fetch(`${BASE_URL}/api/reports/user/patient001`);
    const userReportsData = await userReportsResponse.json();
    console.log(`✅ User reports: ${userReportsData.count}`);
    console.log('');

    // Test 5: Analyze report with Gemini AI
    console.log('5️⃣ Analyzing report with Gemini AI...');
    console.log('(This may take a few seconds...)');
    const analyzeResponse = await fetch(`${BASE_URL}/api/reports/${reportId}/analyze`, {
      method: 'POST'
    });
    const analyzeData = await analyzeResponse.json();
    console.log('✅ AI Analysis:');
    console.log(analyzeData.data.analysis.substring(0, 200) + '...');
    console.log('');

    // Test 6: Ask AI a question
    console.log('6️⃣ Asking Gemini AI a medical question...');
    const aiQueryResponse = await fetch(`${BASE_URL}/api/reports/ai/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: 'What are the recommended lifestyle changes for managing Type 2 Diabetes?'
      })
    });
    const aiQueryData = await aiQueryResponse.json();
    console.log('✅ AI Response:');
    console.log(aiQueryData.data.response.substring(0, 200) + '...');
    console.log('');

    // Test 7: Update report
    console.log('7️⃣ Updating report...');
    const updateResponse = await fetch(`${BASE_URL}/api/reports/${reportId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        report: {
          blood_sugar: '150 mg/dL',
          notes: 'Improvement noted after medication adjustment'
        }
      })
    });
    const updateData = await updateResponse.json();
    console.log('✅ Report updated successfully');
    console.log('');

    console.log('🎉 All tests passed!');
    console.log('\n📚 Check API_DOCUMENTATION.md for complete endpoint details');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n⚠️ Make sure the server is running: npm start');
  }
}

// Run tests
testAPI();
