document.getElementById("addBtn").addEventListener("click", function () {
    let habitText = document.getElementById("habitInput").value;

    if (habitText.trim() === "") {
        alert("Please enter a habit!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = habitText;

    let delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "deleteBtn";

    delBtn.addEventListener("click", function () {
        li.remove();
        alert("Habit removed!");
    });

    li.appendChild(span);
    li.appendChild(delBtn);

    document.getElementById("habitList").appendChild(li);
    document.getElementById("habitInput").value = "";

    alert("Habit added!");
});