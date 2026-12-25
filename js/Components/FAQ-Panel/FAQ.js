

import { faqData } from "../../../source/faqData.js";

// عناصر DOM
const faqTitle = document.getElementById("faqPanelTitle");
const backBtn = document.getElementById("faqBackBtn");

const faqLevel1 = document.getElementById("faqLevel1");
const faqLevel2 = document.getElementById("faqLevel2");
const faqLevel3 = document.getElementById("faqLevel3");

const faqCategoriesList = document.getElementById("faqCategoriesList");
const questionsList = document.getElementById("questionsList");
const answerContent = document.getElementById("answerContent");


const faqSearchInput = document.getElementById("faqSearchInput");

// تاریخچه صفحات
let levelHistory = [];

/* ----------------------------
   توابع کمکی
---------------------------- */

function setActiveLevel(level) {
    [faqLevel1, faqLevel2, faqLevel3]
        .forEach(el => el.classList.remove("active"));

    level.classList.add("active");
}

/* ----------------------------
   نمایش دسته‌بندی‌ها
---------------------------- */

export function renderCategories() {

    faqCategoriesList.innerHTML = Object.entries(faqData)
        .map(([key, item]) => `
            <div class="faq-category-item" data-key="${key}">
                <span>${item.title}</span>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="m15 18-6-6 6-6"></path>
                </svg>
            </div>
        `)
        .join("");

    faqCategoriesList
        .querySelectorAll(".faq-category-item")
        .forEach(item => {

            item.onclick = () => {

                const node =
                    faqData[item.dataset.key];

                levelHistory.push({
                    type: "root"
                });

                showLevel(node);
            };
        });
}

/* ----------------------------
   نمایش صفحه اول
---------------------------- */

export function showLevel1() {

    faqTitle.innerText = "سوالات متداول";

    setActiveLevel(faqLevel1);

    backBtn.style.display = "none";

    levelHistory = [];
}

/* ----------------------------
   نمایش زیرشاخه‌ها یا سوالات
---------------------------- */

function showLevel(data) {

    setActiveLevel(faqLevel2);

    faqTitle.innerText = data.title;

    backBtn.style.display = "flex";

    questionsList.innerHTML = "";

    // زیرشاخه دارد
    if (data.levels?.length) {

        data.levels.forEach(level => {

            const div = document.createElement("div");

            div.className = "faq-question-item";

            div.innerHTML = `
                <div>
                <h5>${level.title}</h5>
               
                </div>
                 <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="m15 18-6-6 6-6"></path>
                </svg>
            `;

            div.onclick = () => {

                levelHistory.push(data);

                showLevel(level);
            };

            questionsList.appendChild(div);
        });

        return;
    }

    // سوالات دارد
    if (data.questions?.length) {

        data.questions.forEach(question => {

            const div = document.createElement("div");

            div.className = "faq-question-item";

            div.innerHTML = `
                <h5>${question.question}</h5>
                
            `;

            div.onclick = () => {

                levelHistory.push(data);

                showAnswer(question);
            };

            questionsList.appendChild(div);
        });
    }
}

/* ----------------------------
   نمایش پاسخ
---------------------------- */

function showAnswer(question) {

    setActiveLevel(faqLevel3);

    faqTitle.innerText = "پاسخ سوال";

    backBtn.style.display = "flex";

    answerContent.innerHTML = `
        <h4>${question.question}</h4>
        <div class="answer-text">
            ${question.answer}
        </div>
    `;
}

/* ----------------------------
   نتایج جستجو
---------------------------- */

export function showSearchResults(results, keyword) {

    setActiveLevel(faqLevel2);

    faqTitle.innerText =
        `نتایج جستجو برای: "${keyword}"`;

    backBtn.style.display = "flex";

    questionsList.innerHTML = "";

    if (!results.length) {

        questionsList.innerHTML = `
            <div class="faq-empty">
                نتیجه‌ای پیدا نشد 😕
            </div>
        `;

        return;
    }

    results.forEach(question => {

        const div = document.createElement("div");

        div.className = "faq-question-item";

        div.innerHTML = `
            <h5>${question.question}</h5>
            
        `;

        div.onclick = () =>
            showAnswer(question);

        questionsList.appendChild(div);
    });
}

/* ----------------------------
   بازنشانی
---------------------------- */

export function resetToLevel1() {

    levelHistory = [];

    showLevel1();
}

/* ----------------------------
   دکمه بازگشت
---------------------------- */

backBtn.onclick = () => {

    faqSearchInput.value = "";   
    if (!levelHistory.length) {

        showLevel1();

        return;
    }

    const prev =
        levelHistory.pop();

    if (!prev || prev.type === "root") {

        showLevel1();

        return;
    }

    showLevel(prev);
};

/* ----------------------------
   راه‌اندازی FAQ
---------------------------- */

export function initFaq() {

    renderCategories();

    showLevel1();
}