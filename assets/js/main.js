const inputTask = document.querySelector('#inputTask');
const inputTime = document.querySelector('#inputTime');
const addTaskButton = document.querySelector('.add');
const taskTable = document.querySelector('#taskTable');
const modalContainer = document.querySelector('.modalContainer');
const editTaskInput = document.querySelector('#editTask');
const editTimeInput = document.querySelector('#editTime');
const saveEditButton = document.querySelector('.edit');


class task{
    constructor(taskName, date, status = 'Pendente') {
        this.taskName = taskName
        this.date = date
        this.status = status
    }
}

const taskList = [];

const convertTime = (inputTime) => {
    const today = new Date();
    const[hour, minute, second] = inputTime.split(":").map(Number)
    today.setHours(hour, minute, second || 0, 0)
    return today.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    })
}

const taskTableElement = (task, index) => {
    return task.map((taskSlot, index) => {


        return `
        <tr class="trItem" data-index="${index}">
        <td>${taskSlot.taskName}</td>        
        <td>${taskSlot.date}</td>        
        <td>${taskSlot.status}</td>        
        <td>
            <div class="dropdown-menu">
              <button class="drop">
                ···
              </button>
              <div class="dropContent">
                <button class="editButton">Editar</button>
                <button class="removeButton">Excluir</button>
                <button class="status">Concluir</button>
              </div>
            </div>

          </td>
        </tr>
        `

    }).join('')
}

const addNewTask = () => {
    const taskInput = inputTask.value;
    const timeInput = convertTime(inputTime.value);

    if(inputTask.value){
        const newTask = new task(taskInput, timeInput)
        taskList.push(newTask)
        taskTable.innerHTML = taskTableElement(taskList)
    }
}

addTaskButton.addEventListener('click', () => {
    addNewTask()
    inputTime.value = '';
    inputTask.value = '';
    inputTask.focus();
})
inputTime.addEventListener('keypress', (e) => {
    if(e.keyCode === 13){
        addNewTask()
        inputTime.value = '';
        inputTask.value = '';
        inputTask.focus();
    }
})

taskTable.addEventListener('click', (e) => {
    const target = e.target;
    const row = target.closest('.trItem')
    const index = row.dataset.index;
    const taskIndex = taskList[index];

    if(target.classList.contains('status')){
        taskIndex.status = 'Concluido'
        taskTable.innerHTML = taskTableElement(taskList)
    }
    else if(target.classList.contains('drop')){
        const dropContent = target.nextElementSibling
        dropContent.classList.toggle('open');
    }
    else if(target.classList.contains('removeButton')){
        taskList.splice(index, 1);
        taskTable.innerHTML = taskTableElement(taskList)
    }else if (target.classList.contains('editButton')) {
        const taskToEdit = taskList[index];

        modalContainer.dataset.editingIndex = index;

        editTaskInput.value = taskToEdit.taskName;
        editTimeInput.value = taskToEdit.date;

        modalContainer.classList.add('active');
    }
});
const saveChanges = () => {
    const index = modalContainer.dataset.editingIndex;

    if (index === undefined) return;

    const newName = editTaskInput.value.trim();
    const newTime = editTimeInput.value;

    if (newName && newTime) {
        taskList[index].taskName = newName;
        taskList[index].date = newTime;

        taskTable.innerHTML = taskTableElement(taskList)

        modalContainer.classList.remove('active');
        delete modalContainer.dataset.editingIndex;
    } else {
        alert("Por favor, preencha todos os campos.");
    }
};

saveEditButton.addEventListener('click', saveChanges);
