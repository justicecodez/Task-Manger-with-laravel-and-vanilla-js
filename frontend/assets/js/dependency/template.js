import { deleteTask, deleteTaskList } from "./utils.js";

export function table(id, title, description, date) {
  const row=document.createElement('tr');
  row.classList.add('bg-white', 'border-b', 'dark:bg-gray-800', 'dark:border-gray-700', 'hover:bg-gray-50', 'dark:hover:bg-gray-600');
  const cell1=document.createElement('td');
  cell1.classList.add('px-4','py-4', 'capitalize', 'text-gray-400', 'font-semibold');
  cell1.textContent=title;

  const cell2=document.createElement('td');
  cell2.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell2.textContent=description;

  const cell3=document.createElement('td');
  cell3.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell3.textContent=date;

  const cell4=document.createElement('td');
  cell4.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');

  const deleteBtn=document.createElement('button');
  deleteBtn.setAttribute('data-id', id)
  deleteBtn.classList.add('text-white', 'p-2', 'bg-red-700', 'mx-2', 'my-2', 'rounded-lg', 'hover:bg-red-500' );
  deleteBtn.addEventListener('click', deleteTask);
  
  const editBtn=document.createElement('button');
  editBtn.setAttribute('data-id', id)
  editBtn.classList.add('text-white', 'p-2', 'bg-yellow-700', 'mx-2', 'my-2', 'rounded-lg', 'hover:bg-yellow-500' );
  editBtn.textContent='Edit'
  editBtn.addEventListener('click', function(event){
    let id=event.currentTarget.dataset.id;
    const setId = encodeURIComponent(id);
    window.location="./edit.html?id="+setId
  })

  deleteBtn.textContent='Delete';
  cell4.appendChild(deleteBtn);
  cell4.appendChild(editBtn)

  row.appendChild(cell1);
  row.appendChild(cell2);
  row.appendChild(cell3);
  row.appendChild(cell4);

  return row;
}

export function userTable(id, title, description, date) {
  const row=document.createElement('tr');
  row.classList.add('bg-white', 'border-b', 'dark:bg-gray-800', 'dark:border-gray-700', 'hover:bg-gray-50', 'dark:hover:bg-gray-600');
  
  const cell1=document.createElement('td');
  cell1.classList.add('px-4','py-4', 'capitalize', 'text-gray-400', 'font-semibold');
  cell1.textContent=title;

  const cell2=document.createElement('td');
  cell2.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell2.textContent=description;

  const cell3=document.createElement('td');
  cell3.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell3.textContent=date;

  const cell4=document.createElement('td');
  cell4.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  
  const tasklist=document.createElement('button');
  tasklist.setAttribute('data-id', id)
  tasklist.classList.add('text-white', 'p-2', 'bg-yellow-700', 'mx-2', 'my-2', 'rounded-lg', 'hover:bg-yellow-500' );
  tasklist.textContent='View Tasklist'
  tasklist.addEventListener('click', function(event){
    let id=event.currentTarget.dataset.id;
    const setId = encodeURIComponent(id);
    window.location="./tasklist.html?id="+setId
  })

  const arrow=document.createElement('i');
  arrow.classList.add('fa', 'ms-2', 'fa-arrow-right');
  tasklist.appendChild(arrow)

  cell4.appendChild(tasklist)

  row.appendChild(cell1);
  row.appendChild(cell2);
  row.appendChild(cell3);
  row.appendChild(cell4);

  return row;
}

export function userTaskListTable(title, description, status, due_date, priority, id){
  const row=document.createElement('tr');
  row.classList.add('bg-white', 'border-b', 'dark:bg-gray-800', 'dark:border-gray-700', 'hover:bg-gray-50', 'dark:hover:bg-gray-600');
  
  const cell1=document.createElement('td');
  cell1.classList.add('px-4','py-4', 'capitalize', 'text-gray-400', 'font-semibold');
  cell1.textContent=title;

  const cell2=document.createElement('td');
  cell2.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell2.textContent=description;

  const cell3=document.createElement('td');
  cell3.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell3.appendChild(pTag(status))

  const cell4=document.createElement('td');
  cell4.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell4.appendChild(pTag(priority))

  const cell5=document.createElement('td');
  cell5.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');
  cell5.textContent=due_date;

  const cell6=document.createElement('td');
  cell6.classList.add('px-4','py-4', 'capitalize', 'text-gray-400');

  const deleteBtn=document.createElement('button');
  deleteBtn.setAttribute('data-id', id)
  deleteBtn.classList.add('text-white', 'p-2', 'bg-red-700', 'mx-2', 'my-2', 'rounded-lg', 'hover:bg-red-500' );
  deleteBtn.addEventListener('click', deleteTaskList);
  
  const editBtn=document.createElement('button');
  editBtn.setAttribute('data-id', id)
  editBtn.classList.add('text-white', 'p-2', 'bg-yellow-700', 'mx-2', 'my-2', 'rounded-lg', 'hover:bg-yellow-500' );
  editBtn.textContent='Edit'
  editBtn.addEventListener('click', function(event){
    let id=event.currentTarget.dataset.id;
    const setId = encodeURIComponent(id);
    window.location="./edit.html?id="+setId
  })

  deleteBtn.textContent='Delete';
  cell6.appendChild(deleteBtn);
  cell6.appendChild(editBtn)
  
  row.appendChild(cell1);
  row.appendChild(cell2);
  row.appendChild(cell3);
  row.appendChild(cell4);
  row.appendChild(cell5);
  row.appendChild(cell6);
  return row;

}

function colorColumn(condition ) {
  const opt={
    'on_hold':"bg-red-700", 
    'high':"bg-red-700", 
    'in_progress': 'bg-yellow-700',
    'medium': 'bg-yellow-700',
    'completed': 'bg-green-500',
    'low': 'bg-green-700',
  };
  if (opt.hasOwnProperty(condition)) {
    return opt[condition]
  }
}

function pTag(col) {
  const opt={
    'on_hold':"On Hold", 
    'high':"High", 
    'in_progress': 'In Progress',
    'medium': 'Medium',
    'completed': 'Completed',
    'low': 'Low',
  };
  const p=document.createElement('p')
  p.classList.add('p-1', 'text-center', 'text-white', colorColumn(col),)
  p.textContent=opt[col];
  return p;
}