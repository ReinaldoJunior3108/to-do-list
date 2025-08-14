const inputTask = document.querySelector('#inserirTarefa')
const inputTime = document.querySelector('#time')
const addButton = document.querySelector('.add')
const tableBody = document.querySelector('#tabela')

class taskObject{
    constructor(name, date, status = 'Pendente') {
        this.name = name
        this.date = date
        this.status = status
    }
}

const add = (item, index) => {

    return item.map((item, index) => {

        const isCompleted = item.status === 'Concluido';

        const tRowStyle = isCompleted ? `completed` : ``

        const buttonCell = isCompleted ? `<td>✅</td>` : `<td><button class="status">Concluir</button></td>`;

       return  `<tr class="trItem ${tRowStyle}" data-index="${index}">
                <td>${item.name}</td>
                <td>${item.date}</td>
                <td>${item.status}</td>
                ${buttonCell}
            </tr>`}).join('')
}

const taskList= [];

const timeConverted = (timeString) => {
    const today = new Date();
    const [hour, minutes, seconds] = timeString.split(":").map(Number)
    today.setHours(hour, minutes, seconds || 0, 0)
    return today.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    })

}

const addTask = () => {
    const taskName = inputTask.value;
    const timeInput = inputTime.value;
    const newTime = timeConverted(timeInput)

    if(inputTask.value && inputTime.value){
        const newTaskObject = new taskObject(taskName, newTime)
        taskList.push(newTaskObject)
        tableBody.innerHTML = add(taskList)
    }
}

addButton.addEventListener('click', () => {
    addTask()
})

tableBody.addEventListener('click', (e) => {
    if(e.target.classList.contains('status')){
        const index = e.target.closest('.trItem').dataset.index

        const taskIndex = taskList[index];

        taskIndex.status = 'Concluido'

        tableBody.innerHTML = add(taskList)


    }

})