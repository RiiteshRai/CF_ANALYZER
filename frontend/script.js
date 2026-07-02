
let userId = document.getElementById("userId");
let btn = document.getElementById("btn");
let aiSearch = document.getElementById("aiSearch");
let answer = document.getElementById("answer");

let urlProfile = "https://codeforces.com/api/user.info?handles=";
let urlStats = "https://codeforces.com/api/user.status?handle=";

aiSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        btn.click();
    }
});

btn.addEventListener("click", async () => {
    answer.innerHTML = "📊 Analyzing your profile..."
    const question = aiSearch.value.trim();
    getMessage(userId.value, question);

}
)


async function getMessage(handle, question) {
    const response = await fetch("http://localhost:3000/ask-ai", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            handle: handle,
            question: question


        })

    });
    const data = await response.json();
    answer.innerHTML = "";
    answer.innerHTML = marked.parse(data.answer);
    console.log(data);

}
