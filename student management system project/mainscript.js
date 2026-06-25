let students = [];

function addStudent() {
    let name = document.getElementById("studentName").value;
    let id = document.getElementById("studentId").value;

    if (name === "" || id === "") {
        alert("Please enter all fields");
        return;
    }

    students.push({
        id: id,
        name: name
    });

    displayStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

function searchStudent() {
    let searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    let filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.id.includes(searchValue)
    );

    filteredStudents.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}