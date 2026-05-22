document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('prediction-form');
    const FEATURES_COUNT = parseInt(form.dataset.featuresCount, 10);
    const btnLoadHealthy = document.getElementById('btn-load-healthy');
    const btnLoadPD = document.getElementById('btn-load-parkinsons');
    const btnClear = document.getElementById('btn-clear');
    const submitBtn = document.getElementById('submit-btn');
    const spinner = document.getElementById('spinner');
    
    const resultContainer = document.getElementById('result-container');
    const resultBadge = document.getElementById('result-badge');
    const resultConfidence = document.querySelector('#result-confidence span');

    // Sample data (Healthy)
    // Ordered: ['PPE', 'spread1', 'MDVP:Fo(Hz)', 'spread2', 'MDVP:Flo(Hz)']
    const healthyExample = [0.085569, -7.348300, 197.07600, 0.177551, 192.05500];

    // Sample data (Parkinson's)
    const pdExample = [0.284654, -4.813031, 119.99200, 0.266482, 74.99700];

    function fillForm(data) {
        for (let i = 0; i < Math.min(data.length, FEATURES_COUNT); i++) {
            const input = document.getElementById(i.toString());
            if (input) {
                input.value = data[i];
            }
        }
    }

    btnLoadHealthy.addEventListener('click', () => fillForm(healthyExample));
    btnLoadPD.addEventListener('click', () => fillForm(pdExample));
    
    btnClear.addEventListener('click', () => {
        form.reset();
        resultContainer.classList.add('hidden');
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Gather features
        const features = [];
        for (let i = 0; i < FEATURES_COUNT; i++) {
            const val = document.getElementById(i.toString()).value;
            features.push(parseFloat(val));
        }

        // UI State: Loading
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Analyzing...';
        spinner.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        resultBadge.className = 'result-badge'; // reset class

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ features })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Server error occurred');
            }

            // Display results
            if (data.is_parkinsons) {
                resultBadge.textContent = 'High Probability of Parkinson\'s Detected';
                resultBadge.classList.add('positive');
            } else {
                resultBadge.textContent = 'Healthy Range Detected';
                resultBadge.classList.add('negative');
            }
            
            resultConfidence.textContent = `${data.confidence}%`;
            resultContainer.classList.remove('hidden');

            // Scroll to result smoothly
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        } catch (error) {
            alert('Prediction failed: ' + error.message);
        } finally {
            // UI State: Reset
            submitBtn.disabled = false;
            submitBtn.querySelector('span').textContent = 'Analyze Data';
            spinner.classList.add('hidden');
        }
    });
});
