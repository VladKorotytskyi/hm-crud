const API_URL = 'http://localhost:3000/students';

function getStudents() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => renderStudents(data))
    .catch(error => console.error('Помилка отримання студентів:', error));
}

// Відобразити студентів у таблиці
function renderStudents(students) {
  const tbody = document.querySelector('#students-table tbody');
  tbody.innerHTML = '';

  students.forEach(student => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.skills.join(', ')}</td>
      <td>${student.email}</td>
      <td>${student.isEnrolled ? 'Записаний' : 'Не записаний'}</td>
      <td>
        <button onclick="updateStudent(${student.id})">Оновити</button>
        <button onclick="deleteStudent(${student.id})">Видалити</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// Додати студента
function addStudent(e) {
  e.preventDefault();

  const student = {
    name: document.getElementById('name').value,
    age: parseInt(document.getElementById('age').value),
    course: document.getElementById('course').value,
    skills: document.getElementById('skills').value.split(',').map(s => s.trim()),
    email: document.getElementById('email').value,
    isEnrolled: document.getElementById('isEnrolled').checked
  };

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  })
    .then(res => res.json())
    .then(() => {
      getStudents();
      document.getElementById('add-student-form').reset();
    })
    .catch(err => console.error('Помилка додавання студента:', err));
}

// Оновити студента
function updateStudent(id) {
  const newCourse = prompt('Введіть новий курс:');
  if (!newCourse) return;

  fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ course: newCourse })
  })
    .then(res => res.json())
    .then(() => getStudents())
    .catch(err => console.error('Помилка оновлення студента:', err));
}

// Видалити студента
function deleteStudent(id) {
  if (!confirm('Ви впевнені, що хочете видалити студента?')) return;

  fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })
    .then(() => getStudents())
    .catch(err => console.error('Помилка видалення студента:', err));
}

// Обробники подій
document.getElementById('get-students-btn').addEventListener('click', getStudents);
document.getElementById('add-student-form').addEventListener('submit', addStudent);
