const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const newTaskInput = document.getElementById('newTask');

const countSpan = document.getElementById('count');
const increaseBtn = document.getElementById('increaseBtn');

let count = 0;

// Add task
addTaskBtn.addEventListener('click', () => {
  const taskText = newTaskInput.value.trim();
  if(taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;

  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'Complete';
  completeBtn.className = 'complete';
  completeBtn.addEventListener('click', () => {
    li.style.textDecoration = 'line-through';
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete';
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  newTaskInput.value = '';
});

// Increase counter
increaseBtn.addEventListener('click', () => {
  count++;
  countSpan.textContent = count;
});
