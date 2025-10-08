interface Task {
  id: string;
  name: string;
  dueDate: string | null;
  completed: boolean;
}

const taskNameInput = document.getElementById('task-name') as HTMLInputElement;
const dueDateInput = document.getElementById('due-date') as HTMLInputElement;
const todoForm = document.querySelector('.todo-form') as HTMLFormElement;
const todoList = document.querySelector('.todo-list') as HTMLUListElement;

let tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || '[]');

const saveTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const renderTasks = () => {
  todoList.innerHTML = '';
  tasks.forEach(task => {
    const taskItem = document.createElement('li');
    taskItem.className = `todo-item ${task.completed ? 'completed' : ''}`;
    taskItem.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} />
      <span>${task.name} ${task.dueDate ? `(Due: ${task.dueDate})` : ''}</span>
      <button class="delete-btn">Delete</button>
    `;

    const checkbox = taskItem.querySelector('input[type="checkbox"]') as HTMLInputElement;
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = taskItem.querySelector('.delete-btn') as HTMLButtonElement;
    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    todoList.appendChild(taskItem);
  });
};

todoForm.addEventListener('submit', e => {
  e.preventDefault();
  const taskName = taskNameInput.value;
  if (taskName) {
    const newTask: Task = {
      id: new Date().toISOString(),
      name: taskName,
      dueDate: dueDateInput.value || null,
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskNameInput.value = '';
    dueDateInput.value = '';
  }
});

renderTasks();
