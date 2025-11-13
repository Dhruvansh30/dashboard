// ------------------ Sample Dynamic Data ------------------
const dashboardData = {
    meetings: [5, 8, 3, 6, 9],
    meetingsLabels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    amountProposed: [20000, 35000, 15000, 50000],
    amountLabels: ["Campaign A", "Campaign B", "Campaign C", "Campaign D"],
    dealsCreated: [3],
    meetingType: {
        physical: 10,
        virtual: 15,
        telephonic: 7
    },
    meetingStages: [2, 6, 4, 8],
    meetingStagesLabels: ["Stage 1", "Stage 2", "Stage 3", "Stage 4"],
    approvalStatus: {
        approved: 12,
        disapproved: 3,
        pending: 5
    }
};

// Store chart instances for updating
let chartInstances = {};

// Modal Functions
function openModal(modalType) {
    const modalId = {
        'meetings': 'meetingsModal',
        'amount': 'amountModal',
        'deals': 'dealsModal',
        'meetingType': 'meetingTypeModal',
        'meetingStages': 'meetingStagesModal',
        'approvalStatus': 'approvalStatusModal'
    }[modalType];
    
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalType) {
    const modalId = {
        'meetings': 'meetingsModal',
        'amount': 'amountModal',
        'deals': 'dealsModal',
        'meetingType': 'meetingTypeModal',
        'meetingStages': 'meetingStagesModal',
        'approvalStatus': 'approvalStatusModal'
    }[modalType];
    
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Add Data Functions
function addMeetingsData() {
    const label = document.getElementById('meetingsLabel').value;
    const value = parseInt(document.getElementById('meetingsValue').value);
    
    if (!label || isNaN(value)) {
        alert('Please fill in all fields');
        return;
    }
    
    dashboardData.meetingsLabels.push(label);
    dashboardData.meetings.push(value);
    
    updateChart('meetingsChart');
    clearInputs(['meetingsLabel', 'meetingsValue']);
    closeModal('meetings');
}

function addAmountData() {
    const label = document.getElementById('amountLabel').value;
    const value = parseInt(document.getElementById('amountValue').value);
    
    if (!label || isNaN(value)) {
        alert('Please fill in all fields');
        return;
    }
    
    dashboardData.amountLabels.push(label);
    dashboardData.amountProposed.push(value);
    
    updateChart('amountChart');
    clearInputs(['amountLabel', 'amountValue']);
    closeModal('amount');
}

function addDealsData() {
    const value = parseInt(document.getElementById('dealsValue').value);
    
    if (isNaN(value)) {
        alert('Please enter a valid number');
        return;
    }
    
    dashboardData.dealsCreated[0] += value;
    
    updateChart('dealsChart');
    clearInputs(['dealsValue']);
    closeModal('deals');
}

function addMeetingTypeData() {
    const type = document.getElementById('meetingTypeSelect').value;
    const value = parseInt(document.getElementById('meetingTypeValue').value);
    
    if (isNaN(value)) {
        alert('Please enter a valid number');
        return;
    }
    
    dashboardData.meetingType[type] += value;
    
    updateChart('meetingTypeChart');
    clearInputs(['meetingTypeValue']);
    document.getElementById('meetingTypeSelect').value = 'physical';
    closeModal('meetingType');
}

function addMeetingStagesData() {
    const label = document.getElementById('stagesLabel').value;
    const value = parseInt(document.getElementById('stagesValue').value);
    
    if (!label || isNaN(value)) {
        alert('Please fill in all fields');
        return;
    }
    
    dashboardData.meetingStagesLabels.push(label);
    dashboardData.meetingStages.push(value);
    
    updateChart('meetingStagesChart');
    clearInputs(['stagesLabel', 'stagesValue']);
    closeModal('meetingStages');
}

function addApprovalStatusData() {
    const status = document.getElementById('approvalStatusSelect').value;
    const value = parseInt(document.getElementById('approvalStatusValue').value);
    
    if (isNaN(value)) {
        alert('Please enter a valid number');
        return;
    }
    
    dashboardData.approvalStatus[status] += value;
    
    updateChart('meetingApprovalChart');
    clearInputs(['approvalStatusValue']);
    document.getElementById('approvalStatusSelect').value = 'approved';
    closeModal('approvalStatus');
}

function clearInputs(inputIds) {
    inputIds.forEach(id => {
        document.getElementById(id).value = '';
    });
}

function updateChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].destroy();
    }
    
    if (chartId === 'meetingsChart') {
        createMeetingsChart();
    } else if (chartId === 'amountChart') {
        createAmountChart();
    } else if (chartId === 'dealsChart') {
        createDealsChart();
    } else if (chartId === 'meetingTypeChart') {
        createMeetingTypeChart();
    } else if (chartId === 'meetingStagesChart') {
        createMeetingStagesChart();
    } else if (chartId === 'meetingApprovalChart') {
        createApprovalStatusChart();
    }
}

// Chart Creation Functions
function createMeetingsChart() {
    chartInstances['meetingsChart'] = new Chart(document.getElementById("meetingsChart"), {
        type: "line",
        data: {
            labels: dashboardData.meetingsLabels,
            datasets: [{
                label: "Meetings",
                data: dashboardData.meetings,
                borderColor: "blue",
                fill: false
            }]
        }
    });
}

function createAmountChart() {
    chartInstances['amountChart'] = new Chart(document.getElementById("amountChart"), {
        type: "bar",
        data: {
            labels: dashboardData.amountLabels,
            datasets: [{
                label: "Amount",
                data: dashboardData.amountProposed,
                backgroundColor: "orange"
            }]
        }
    });
}

function createDealsChart() {
    chartInstances['dealsChart'] = new Chart(document.getElementById("dealsChart"), {
        type: "bar",
        data: {
            labels: ["Deals"],
            datasets: [{
                label: "Count",
                data: dashboardData.dealsCreated,
                backgroundColor: "blue"
            }]
        }
    });
}

function createMeetingTypeChart() {
    chartInstances['meetingTypeChart'] = new Chart(document.getElementById("meetingTypeChart"), {
        type: "pie",
        data: {
            labels: ["Physical", "Virtual", "Telephonic"],
            datasets: [{
                data: [
                    dashboardData.meetingType.physical,
                    dashboardData.meetingType.virtual,
                    dashboardData.meetingType.telephonic
                ],
                backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"]
            }]
        }
    });
}

function createMeetingStagesChart() {
    chartInstances['meetingStagesChart'] = new Chart(document.getElementById("meetingStagesChart"), {
        type: "line",
        data: {
            labels: dashboardData.meetingStagesLabels,
            datasets: [{
                label: "Meetings",
                data: dashboardData.meetingStages,
                borderColor: "green",
                fill: false
            }]
        }
    });
}

function createApprovalStatusChart() {
    chartInstances['meetingApprovalChart'] = new Chart(document.getElementById("meetingApprovalChart"), {
        type: "doughnut",
        data: {
            labels: ["Approved", "Disapproved", "Pending"],
            datasets: [{
                data: [
                    dashboardData.approvalStatus.approved,
                    dashboardData.approvalStatus.disapproved,
                    dashboardData.approvalStatus.pending
                ],
                backgroundColor: ["#4CAF50", "#FF5252", "#FFC107"]
            }]
        }
    });
}

// Initialize all charts
createMeetingsChart();
createAmountChart();
createDealsChart();
createMeetingTypeChart();
createMeetingStagesChart();
createApprovalStatusChart();
