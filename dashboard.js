// Display today's date
document.getElementById("todayDate").textContent = new Date().toDateString();

// Mock username from session/localStorage
const username = localStorage.getItem("username") || "User";
document.getElementById("usernameDisplay").textContent = username;

// Handle Mark Attendance button click
document.getElementById("markAttendanceBtn").addEventListener("click", () => {
  // Mock marking attendance
  document.getElementById("markStatus").textContent = "Attendance marked as Present!";
  document.getElementById("markAttendanceBtn").disabled = true;
});
