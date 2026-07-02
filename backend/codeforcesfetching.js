
let urlProfile = "https://codeforces.com/api/user.info?handles=";
let urlStats = "https://codeforces.com/api/user.status?handle=";

const userData = async (handle)=>{
const [response1, response2] = await Promise.all([fetch(`${urlProfile}${handle}`), fetch(`${urlStats}${handle}`)]);

    const [profileInfo, statsInfo] = await Promise.all([await response1.json(), await response2.json()]);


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
    return {
    userProfile,
    solvedQuestion: solvedQuestion.size,
    ratingWiseQuestion:  [...ratingWiseQuestion],
    tagWiseQuestion: [...tagWiseQuestion]
};
}
module.exports= userData;