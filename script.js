document.addEventListener('DOMContentLoaded', () => {
    const apiUrl = 'https://fedskillstest.coalitiontechnologies.workers.dev';
    const username = 'coalition';
    const password = 'skills-test';

    const headers = new Headers();
    headers.append('Authorization', 'Basic ' + btoa(username + ':' + password));

    fetch(apiUrl, { headers })
        .then(response => response.json())
        .then(data => {
            const jessicaTaylor = data.find(patient => patient.name === 'Jessica Taylor');
            if (jessicaTaylor) {
                populatePatientData(jessicaTaylor);
            }
        })
        .catch(error => console.error('Error fetching data:', error));

    function populatePatientData(patient) {
        // Populate patient list
        const patientsList = document.querySelector('.patients-list');
        const li = document.createElement('li');
        li.classList.add('active');
        li.innerHTML = `
            <img src="${patient.profile_picture}" alt="${patient.name}">
            <div class="patient-info">
                <h3>${patient.name}</h3>
                <p>${patient.gender}, ${patient.age}</p>
            </div>
        `;
        patientsList.appendChild(li);

        // Populate patient details
        const patientDetails = document.querySelector('.patient-details');
        patientDetails.innerHTML = `
            <img src="${patient.profile_picture}" alt="${patient.name}" class="patient-photo">
            <h2>${patient.name}</h2>
            <p><strong>Date Of Birth:</strong> ${patient.date_of_birth}</p>
            <p><strong>Gender:</strong> ${patient.gender}</p>
            <p><strong>Contact Info:</strong> ${patient.phone_number}</p>
            <p><strong>Emergency Contacts:</strong> ${patient.emergency_contact}</p>
            <p><strong>Insurance Provider:</strong> ${patient.insurance_type}</p>
            <button>Show All Information</button>
        `;

        // Populate diagnostic list
        const diagnosticListBody = document.querySelector('.diagnostic-list tbody');
        patient.diagnostic_list.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.description}</td>
                <td>${item.status}</td>
            `;
            diagnosticListBody.appendChild(row);
        });

        // Populate lab results
        const labResultsList = document.querySelector('.lab-results ul');
        patient.lab_results.forEach(result => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${result}</span>
                <img src="assets/download-icon.png" alt="Download">
            `;
            labResultsList.appendChild(li);
        });

        // Create blood pressure chart
        createBloodPressureChart(patient.diagnosis_history);

        // Populate vital signs
        const latestVitals = patient.diagnosis_history[patient.diagnosis_history.length - 1];
        document.querySelector('.vital:nth-child(1) h3').textContent = `${latestVitals.respiratory_rate.value} bpm`;
        document.querySelector('.vital:nth-child(2) h3').textContent = `${latestVitals.temperature.value}°F`;
        document.querySelector('.vital:nth-child(3) h3').textContent = `${latestVitals.heart_rate.value} bpm`;
    }

    function createBloodPressureChart(history) {
        const labels = history.map(item => `${item.month.substring(0, 3)}, ${item.year}`);
        const systolicData = history.map(item => item.blood_pressure.systolic.value);
        const diastolicData = history.map(item => item.blood_pressure.diastolic.value);

        const ctx = document.getElementById('bloodPressureChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Systolic',
                        data: systolicData,
                        borderColor: '#E66FD2',
                        backgroundColor: '#E66FD2',
                        fill: false,
                        tension: 0.4
                    },
                    {
                        label: 'Diastolic',
                        data: diastolicData,
                        borderColor: '#8C6FE6',
                        backgroundColor: '#8C6FE6',
                        fill: false,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false
                    }
                }
            }
        });
    }
});
