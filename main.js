const changeThemeButton = document.querySelector(".change-theme-btn");
const body = document.querySelector("body");

changeThemeButton.addEventListener("click", () => {
    console.log("data-theme");
    if(body.getAttribute("data-theme") === "dark") {
        body.setAttribute("data-theme", "light");
    }else {
        body.setAttribute("data-theme", "dark");
    }

    if (changeThemeBtn.getAttribute("data-theme") === "dark") {
    changeThemeBtn.setAttribute("data-theme", 'blue');
  } else {
    changeThemeBtn.setAttribute("data-theme", "dark");
  }

})