// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msg = document.getElementById("form-msg");

  if (!name || !email || !message) {
    msg.style.color = "red";
    msg.textContent = "⚠️ All fields are required!";
    return;
  }

  const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  if (!emailRegex.test(email)) {
    msg.style.color = "red";
    msg.textContent = "⚠️ Enter a valid email!";
    return;
  }

  msg.style.color = "green";
  msg.textContent = "✅ Form submitted successfully!";
  this.reset();
});

// To-Do List
function addTask() {
  const input = document.getElementById("todoInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  li.addEventListener("click", () => li.remove());

  document.getElementById("todoList").appendChild(li);
  input.value = "";
}
