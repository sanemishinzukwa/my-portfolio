const name = document.getElementById("name");
const email = document.getElementById("email");
const textarea = document.getElementById("text");
const button = document.getElementById("submit");

function submit(){
    alert("Your form has been submitted with details:",name.value,email.value, textarea.valuet)
}

button.addEventListener("click", () => {
submit();
alert("Your form has been submitted!")
});

