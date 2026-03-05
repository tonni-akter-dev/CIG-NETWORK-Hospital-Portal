// Function to update doctor fields based on Total Doctors input
function updateDoctorFields() {
    const totalDoctors = parseInt(document.getElementById("totalDoctors")?.value) || 0;
    const container = document.getElementById("doctorsContainer");

    if (totalDoctors <= 0) {
        container.innerHTML = "";
        return;
    }

    let html = "";
    for (let i = 1; i <= totalDoctors; i++) {
        html += `
            <div class="doctor-card">
                <div class="doctor-title">Doctor ${i}</div>
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label">Name</label>
                        <input type="text" class="form-control" value="Dr. Name ${i}" placeholder="Enter doctor name" required>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Qualification</label>
                        <input type="text" class="form-control" value="MBBS, MD" placeholder="Enter qualification" required>
                    </div>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}