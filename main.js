const myInput = document.getElementById("myInput");
const myBtn = document.getElementById("myBtn");
const content = document.getElementById("content");
const checkedContent = document.getElementById("checkedContent");

function myFunc() {
  const inputValue = myInput.value;

  const container = document.createElement("div");
  const p = document.createElement("p");
  const checkBoxInput = document.createElement("input");
  if (inputValue !== "") {
    container.className = "flex justify-between";
    p.className = "text-medium text-base";
    checkBoxInput.type = "checkbox";

    p.innerText = inputValue;

    container.appendChild(p);
    container.appendChild(checkBoxInput);

    content.appendChild(container);
    console.log(container);

    checkBoxInput.onchange = function () {
      // const cloneContainer = container.cloneNode(true)
      // console.log(container.cloneNode());

      checkedContent.appendChild(container);
    };

    myInput.value = "";
  } else {
    console.log("Bo'sh");
  }
}
// 1-yo'li
myBtn.onclick = myFunc;

// 2-yo'li
// myBtn.addEventListener("click", myFunc)

// Example
// const myCheckInput = document.getElementById("myCheckInput");

// myCheckInput.onchange = function () {
//   console.log("Change");
// };

function myFunc2() {
  console.log("nimadir");
}

gfddgf