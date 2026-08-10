const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");

    function updateEmptyMessage() {
      if (taskList.children.length === 0) {
        emptyMessage.style.display = "block";
      } else {
        emptyMessage.style.display = "none";
      }
    }

    function addTask() {
      const taskText = taskInput.value.trim();

      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      createTask(taskText);

      taskInput.value = "";
      taskInput.focus();

      updateEmptyMessage();
    }

    function createTask(text) {
      const li = document.createElement("li");

      // Task text
      const span = document.createElement("span");
      span.textContent = text;
      span.className = "task-text";

      // Complete task
      span.addEventListener("click", function () {
        li.classList.toggle("completed");
      });

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "edit";

      editBtn.addEventListener("click", function () {
        const currentText = span.textContent;

        const newText = prompt(
          "Edit your task:",
          currentText
        );

        if (newText !== null && newText.trim() !== "") {
          span.textContent = newText.trim();
        }
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete";

      deleteBtn.addEventListener("click", function () {
        li.remove();
        updateEmptyMessage();
      });

      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);

      taskList.appendChild(li);
    }

    // Add button
    addBtn.addEventListener("click", addTask);

    // Press Enter to add
    taskInput.addEventListener("keypress", function (event) {
      if (event.key === "Enter") {
        addTask();
      }
    });

    updateEmptyMessage();