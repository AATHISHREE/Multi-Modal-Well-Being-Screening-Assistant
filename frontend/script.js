// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const analyzeBtn = document.getElementById('analyzeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const textInput = document.getElementById('textInput');
    const analysisType = document.getElementById('analysisType');
    const resultDiv = document.getElementById('result');
    const loadingDiv = document.getElementById('loading');
    const wellnessTip = document.getElementById('wellnessTip');
    
    // Wellness tips array
    const wellnessTips = [
        "Practice mindfulness meditation for 10 minutes daily to reduce stress and improve focus.",
        "Aim for 7-9 hours of quality sleep each night for optimal mental and physical health.",
        "Stay hydrated - drinking enough water can significantly improve your mood and energy levels.",
        "Take regular breaks during work - the Pomodoro technique (25 min work, 5 min break) is highly effective.",
        "Connect with nature - even a short walk in a park can reduce anxiety and boost your mood.",
        "Practice gratitude by writing down three things you're thankful for each day.",
        "Deep breathing exercises can instantly calm your nervous system - try 4-7-8 breathing.",
        "Limit screen time before bed to improve sleep quality.",
        "Regular physical activity, even light exercise, can reduce symptoms of depression and anxiety.",
        "Maintain social connections - meaningful relationships are crucial for mental wellbeing."
    ];
    
    // Display a random wellness tip
    function displayRandomTip() {
        const randomIndex = Math.floor(Math.random() * wellnessTips.length);
        wellnessTip.innerHTML = `
            <h3>💡 Wellness Tip of the Day</h3>
            <p>${wellnessTips[randomIndex]}</p>
        `;
    }
    
    // Display initial tip
    displayRandomTip();
    
    // Clear button functionality
    clearBtn.addEventListener('click', function() {
        textInput.value = '';
        resultDiv.innerHTML = '<p>Enter text above to analyze your mental wellbeing.</p>';
    });
    
    // Analyze button functionality
    analyzeBtn.addEventListener('click', async function() {
        const text = textInput.value.trim();
        const type = analysisType.value;
        
        if (!text) {
            alert('Please enter some text to analyze.');
            return;
        }
        
        // Show loading animation
        loadingDiv.style.display = 'block';
        resultDiv.innerHTML = '';
        
        try {
            // Send request to backend
            const response = await fetch('http://localhost:5000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: text,
                    analysis_type: type
                })
            });
            
            const data = await response.json();
            
            // Hide loading animation
            loadingDiv.style.display = 'none';
            
            // Display results
            displayResults(data, type);
            
            // Show a new tip after analysis
            displayRandomTip();
            
        } catch (error) {
            console.error('Error:', error);
            loadingDiv.style.display = 'none';
            resultDiv.innerHTML = `
                <div style="color: #e74c3c; background-color: #fdf2f2; padding: 15px; border-radius: 8px; border: 1px solid #f8d7da;">
                    <h3>Error</h3>
                    <p>Failed to connect to the server. Please make sure the backend server is running.</p>
                    <p>Error details: ${error.message}</p>
                </div>
            `;
        }
    });
    
    // Function to display analysis results
    function displayResults(data, type) {
        let html = '';
        
        if (type === 'sentiment') {
            const sentiment = data.sentiment || 'neutral';
            const confidence = data.confidence || 0;
            const score = data.score || 0;
            
            // Determine color based on sentiment
            let sentimentColor = '#3498db'; // default blue
            let emoji = '😐';
            
            if (sentiment === 'positive') {
                sentimentColor = '#2ecc71';
                emoji = '😊';
            } else if (sentiment === 'negative') {
                sentimentColor = '#e74c3c';
                emoji = '😔';
            }
            
            html = `
                <div style="margin-bottom: 20px;">
                    <h3>Sentiment Analysis Results ${emoji}</h3>
                    <div style="background-color: ${sentimentColor}20; padding: 15px; border-radius: 8px; border-left: 4px solid ${sentimentColor};">
                        <p><strong>Sentiment:</strong> <span style="color: ${sentimentColor}; font-weight: bold;">${sentiment.toUpperCase()}</span></p>
                        <p><strong>Confidence:</strong> ${(confidence * 100).toFixed(1)}%</p>
                        <p><strong>Score:</strong> ${score.toFixed(3)}</p>
                    </div>
                </div>
            `;
            
            // Add recommendations based on sentiment
            if (sentiment === 'negative') {
                html += `
                    <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; border: 1px solid #ffeaa7; margin-top: 15px;">
                        <h4>💭 Recommendations</h4>
                        <ul style="margin-left: 20px;">
                            <li>Consider talking to a friend or professional about your feelings</li>
                            <li>Try some mindfulness exercises or deep breathing</li>
                            <li>Engage in a physical activity you enjoy</li>
                        </ul>
                    </div>
                `;
            }
            
        } else if (type === 'wellness') {
            const recommendations = data.recommendations || [];
            const insights = data.insights || [];
            
            html = `
                <div style="margin-bottom: 20px;">
                    <h3>Wellness Analysis Results 🌱</h3>
                    <div style="background-color: #d5f4e6; padding: 15px; border-radius: 8px; border-left: 4px solid #2ecc71;">
                        <p><strong>Overall Assessment:</strong> ${data.overall_assessment || 'Based on your input, here are some wellness insights:'}</p>
                    </div>
                </div>
            `;
            
            if (insights.length > 0) {
                html += `
                    <div style="margin-bottom: 20px;">
                        <h4>🔍 Key Insights</h4>
                        <ul style="margin-left: 20px;">
                            ${insights.map(insight => `<li>${insight}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
            
            if (recommendations.length > 0) {
                html += `
                    <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin-top: 15px;">
                        <h4>💪 Personalized Recommendations</h4>
                        <ul style="margin-left: 20px;">
                            ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
        }
        
        // Add response text if available
        if (data.response) {
            html += `
                <div style="margin-top: 20px; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
                    <h4>📝 Detailed Response</h4>
                    <p>${data.response}</p>
                </div>
            `;
        }
        
        resultDiv.innerHTML = html;
    }
    
    // Add some sample text for testing
    textInput.value = "I've been feeling a bit overwhelmed with work lately. The deadlines are piling up and I'm not sleeping well. On the bright side, I started meditating in the mornings and that's been helping me stay somewhat calm during the day.";
});