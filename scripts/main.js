console.log("理解度チェック: レビュー投稿ボード（解答）");

// 初期データ（変更不要）
const reviews = [
    { name: "さくら", rating: 5, comment: "コスパが良くて驚きました。また買いたいです。" },
    { name: "たかし", rating: 3, comment: "普通です。特に可もなく不可もなくでした。" },
    { name: "みどり", rating: 4, comment: "梱包が丁寧で好印象でした。" },
    { name: "けんじ", rating: 2, comment: "思ったより小さかったです。" },
];

const reviewList = document.querySelector("#review-list");
const reviewCount = document.querySelector("#review-count");
const reviewForm = document.querySelector("#review-form");
const nameInput = document.querySelector("#name");
const ratingInput = document.querySelector("#rating");
const commentInput = document.querySelector("#comment");
const formError = document.querySelector("#form-error");

// ---- 要件1（第20回）：1件分のレビューを <li class="review-card"> にして返す ----
function createReviewCard(review) {
    const li = document.createElement("li");
    li.classList.add("review-card");

    const name = document.createElement("p");
    name.classList.add("review-name");
    name.textContent = review.name;

    const rating = document.createElement("p");
    rating.classList.add("review-rating");
    rating.textContent = `評価: ${review.rating}`;

    const comment = document.createElement("p");
    comment.classList.add("review-comment");
    comment.textContent = review.comment;

    const favBtn = document.createElement("button");
    favBtn.classList.add("fav-btn");
    favBtn.textContent = "★ お気に入り";

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "削除";

    li.append(name, rating, comment, favBtn, deleteBtn);
    return li;
}

// ---- 要件2（第19回）：件数表示と初期描画 ----
function updateReviewCount() {
    const cards = reviewList.querySelectorAll(".review-card");
    reviewCount.textContent = cards.length;
}

reviews.forEach((review) => {
    const card = createReviewCard(review);
    if (review.rating === 5) {
        card.classList.add("highlight");
    }
    reviewList.append(card);
});
updateReviewCount();

// ---- 要件3・要件4（第22回＋第20回）：投稿フォームの検証と追加 ----
reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value;
    const rating = Number(ratingInput.value);
    const comment = commentInput.value;

    if (name === "") {
        formError.textContent = "名前を入力してください。";
        return;
    }
    if (rating < 1 || rating > 5) {
        formError.textContent = "評価は1〜5で入力してください。";
        return;
    }
    if (comment.length < 5) {
        formError.textContent = "コメントは5文字以上で入力してください。";
        return;
    }
    formError.textContent = "";

    const newReview = { name: name, rating: rating, comment: comment };
    const card = createReviewCard(newReview);
    if (rating === 5) {
        card.classList.add("highlight");
    }
    reviewList.append(card);
    updateReviewCount();
    reviewForm.reset();
});

// ---- 要件5・要件6（第23回）：削除とお気に入りをイベント委譲で処理 ----
reviewList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        event.target.closest("li").remove();
        updateReviewCount();
    } else if (event.target.classList.contains("fav-btn")) {
        event.target.closest("li").classList.toggle("favorite");
    }
});
