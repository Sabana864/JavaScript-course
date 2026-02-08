const todoList = [
  // {
  //   name:'make dishes',
  //   dueDate:'12.08.2024'
  // }
];
function rendertodoHTML()
{
  let todoListHTML = '';

  todoList.forEach((todoObj,index)=>
  {
    
    const {name,dueDate} = todoObj;//Shortcut for line 16,17 (Destructuring)
    const html = 
     `<div>${name}</div>
      <div>${dueDate}</div>
      <button class="delete-button js-delete-todo-button">Delete</button>`;
    todoListHTML+=html;
  })
  // for(let i=0;i<todoList.length;i++)
  // {
  //   const todoObj = todoList[i];
  //   const name = todoObj.name;
  //   const dueDate = todoObj.dueDate;
  //   //const {name,dueDate} = todoObj;Shortcut for line 16,17 (Destructuring)
  //   const html = 
  //    `<div>${name}</div>
  //     <div>${dueDate}</div>
  //     <button class="delete-button" onclick="
  //     todoList.splice(${i},1);
  //     rendertodoHTML();
  //     ">Delete</button>`;
  //   todoListHTML+=html;
  // }
  document.querySelector('.js-todo-list')
  .innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-todo-button')
  .forEach((deleteButton,index)=>
  {
    deleteButton.addEventListener('click',()=>
    {
      todoList.splice(index,1);
      rendertodoHTML();
    })
  })

}

document.querySelector('.js-add-todo-button')
.addEventListener('click',()=>
{
  addtodo();
})


function addtodo()
{
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dateInputElement = document.querySelector('.js-due-input');
  const dueDate = dateInputElement.value;

  todoList.push(
    {
     name:name,//name (shorthand property)
     dueDate:dueDate
    }
  );
  console.log(todoList);

  inputElement.value = '';
  dateInputElement.value = '';
  rendertodoHTML();
}