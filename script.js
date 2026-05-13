function checkPassword() {

    let password = document.getElementById("password").value;

    let correctPassword = "1/1/2000";

    if (password === correctPassword) {

        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "message.html";

        }, 800);

    } else {

        alert("الباسوورد غلط يا قلبي 💔");

    }

}

function nextPage() {

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "record.html";

    }, 800);

}

window.addEventListener("click", function () {
    let audio = document.getElementById("bgMusic");
    if (audio) {
        audio.muted = false;
        audio.play();
    }
});