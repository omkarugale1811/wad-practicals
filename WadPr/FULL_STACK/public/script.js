async function addStudent(){

  const name = document.getElementById('name').value;
  const course = document.getElementById('course').value;

  await fetch('/addStudent',{

      method:'POST',

      headers:{
          'Content-Type':'application/json'
      },

      body:JSON.stringify({
          name,
          course
      })
  });

  alert('Student Added');
}

async function getStudents(){

  const res = await fetch('/students');

  const data = await res.json();

  const list = document.getElementById('studentList');

  list.innerHTML = '';

  data.forEach(student => {

      const li = document.createElement('li');

      li.innerText = `${student.name} - ${student.course}`;

      list.appendChild(li);
  });
}