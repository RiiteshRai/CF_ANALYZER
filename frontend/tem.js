
let userId = document.getElementById("userId");
let btn = document.getElementById("btn");
let profileCard = document.getElementById("profileCard");
let ratingWiseSorting = document.getElementById("ratingWiseSorting");
let tagWiseSorting = document.getElementById("tagWiseSorting");

let urlProfile = "https://codeforces.com/api/user.info?handles=";
let urlStats = "https://codeforces.com/api/user.status?handle=";
btn.addEventListener("click", async () => {
  
    profileCard.textContent = "Loading..";
    ratingWiseSorting.innerHTML = "";

    tagWiseSorting.innerHTML = ""

    const [response1, response2] = await Promise.all([fetch(`${urlProfile}${userId.value}`), fetch(`${urlStats}${userId.value}`)]);

    const [profileInfo, statsInfo] = await Promise.all([await response1.json(), await response2.json()]);
    // console.log(profileInfo);

    let userProfile = profileInfo.result[0];
    let userStatus = statsInfo.result;


    let solvedQuestion = new Set();
    let ratingWiseQuestion = new Map();
    let tagWiseQuestion = new Map();

    for (let i = 0; i < userStatus.length; i++) {
        if (userStatus[i].verdict === "OK") {

            let questionId = `${userStatus[i].problem.contestId}${userStatus[i].problem.index}`;

            if (solvedQuestion.has(questionId)) continue;

            let rating = userStatus[i].problem.rating;

            let tag = userStatus[i].problem.tags;

            for (let j = 0; j < tag.length; j++) {

                if (tagWiseQuestion.has(tag[j])) {

                    tagWiseQuestion.set(tag[j], tagWiseQuestion.get(tag[j]) + 1);
                }
                else {

                    tagWiseQuestion.set(tag[j], 1);
                }

            }

            if (rating != undefined) {

                if (ratingWiseQuestion.has(rating)) {

                    ratingWiseQuestion.set(rating, ratingWiseQuestion.get(rating) + 1);
                }

                else {

                    ratingWiseQuestion.set(rating, 1);
                }
            }
            solvedQuestion.add(questionId);

        }

    }
    ratingWiseQuestion = new Map([...ratingWiseQuestion].sort((a, b) => a[0] - b[0]));

    tagWiseQuestion = new Map([...tagWiseQuestion].sort((a, b) => b[1] - a[1]));

    profileCard.innerHTML = "";

      getMessage(userProfile,solvedQuestion,ratingWiseQuestion,tagWiseQuestion);
    displayProfile(userProfile);

    displayStats(solvedQuestion, ratingWiseQuestion, tagWiseQuestion);
    //  console.log(userProfile);


}
)
function displayProfile(userProfile, userStats) {

    let handle = document.createElement("h3");

    handle.className = 'personalInfo';

    let rating = document.createElement("h3");

    rating.className = 'personalInfo';
    let ppf = document.createElement("img");
    ppf.className = 'personalInfo';
    ppf.src = userProfile.avatar;

    rating.textContent = `Rating: ${userProfile.rating} (max rating: ${userProfile.maxRating})`;

    handle.textContent = `Handle: ${userProfile.handle}`;

    profileCard.append(handle);
    profileCard.append(rating);
    profileCard.append(ppf);




}
function displayStats(solvedQuestion, ratingWiseQuestion, tagWiseProblem) {
    let noOfProbelmSolved = document.createElement("h3");

    let tagLine1 = document.createElement("h4");

    let tagLine2 = document.createElement("h4");

    tagLine1.textContent = "Rating Wise Problem solved :";

    tagLine2.textContent = "Topic Wise Problem solved :";

    noOfProbelmSolved.textContent = `No. of Problems Solved : ${solvedQuestion.size}`;

    ratingWiseSorting.append(noOfProbelmSolved);


    ratingWiseSorting.append(tagLine1);

    for (let [rating, solved] of ratingWiseQuestion) {

        let ratingLine = document.createElement("li");

        ratingLine.textContent = `${rating}: ${solved}`;
        ratingLine.style.color = tierColor(rating);

        ratingWiseSorting.append(ratingLine);
    }

    tagWiseSorting.append(tagLine2);

    for (let [tag, solved] of tagWiseProblem) {

        let ratingLine = document.createElement("li");

        ratingLine.textContent = `${tag}: ${solved}`;

        tagWiseSorting.append(ratingLine);
    }
 



}
function tierColor(rating) {
    if (rating < 1200) return "#9aa0ac";  // lighter gray (your --muted)
    if (rating < 1400) return "#4ade80";  // green
    if (rating < 1600) return "#22d3ee";  // cyan
    if (rating < 1900) return "#60a5fa";  // lighter blue, readable on dark
    if (rating < 2100) return "#c084fc";  // violet
    if (rating < 2400) return "#fb923c";  // orange
    return "#f87171";                     // red
}
 




async function getMessage(profileInfo,solvedQuestion,ratingWiseList,tagWiseList) {
    const response= await fetch("http://localhost:3000/ask-ai",{
        method: "POST",
        headers:{
            "Content-Type" : "application/json"
        },
        body : JSON.stringify ({
            userProfile: profileInfo,
            noOfProbelmSolved: solvedQuestion.size,
            
            ratingWiseList: [...ratingWiseList],
            tagWiseList: [...tagWiseList]

             })
        
    });
    const data = await response.json();

        console.log(data);

}
