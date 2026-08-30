const btns = document.querySelectorAll(".number");
const submit = document.querySelector(".submit-btn");
const rating = document.querySelector(".active-rating-container");
const thanks = document.querySelector(".thanks-container");
const submitDiv = document.querySelector(".submit");
let btnVlaue = "";
let h2 = document.querySelector("h2");
let pSubmit = document.createElement("p");
pSubmit.append("please select rate");
pSubmit.classList.add("submit-p");

btns.forEach(function (button) {
    button.addEventListener("click", function () {
        btnVlaue = button.textContent;
    });
});

submit.addEventListener("click", function () {
    if (btnVlaue === "") {
        submitDiv.append(pSubmit);
    } else {
        rating.classList.remove("active-rating-container");
        rating.classList.add("rating-container");
        thanks.classList.remove("thanks-container");
        thanks.classList.add("thanks-container-active");
        
        console.log(btnVlaue);
        h2.append(`You selected ${btnVlaue} of 5`);
    }
});
