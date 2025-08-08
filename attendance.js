// Mock attendance data (normally you'd fetch this from backend API)
const attendanceRecords = [
  { date: '2025-07-29', status: 'Present' },
  { date: '2025-07-28', status: 'Absent' },
  { date: '2025-07-27', status: 'Present' },
  { date: '2025-07-26', status: 'Present' },
  { date: '2025-07-25', status: 'Absent' }
];

const tbody = document.getElementById("attendanceBody");

attendanceRecords.forEach(record => {
  const row = document.createElement("tr");

  const dateCell = document.createElement("td");
  dateCell.textContent = new Date(record.date).toDateString();
  row.appendChild(dateCell);

  const statusCell = document.createElement("td");
  statusCell.textContent = record.status;
  statusCell.classList.add(record.status.toLowerCase()); // present or absent class
  row.appendChild(statusCell);

  tbody.appendChild(row);
});
