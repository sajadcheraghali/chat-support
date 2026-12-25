import { sendMessage } from "./Components/sendMessage/sendMessage.js";
import { faqData } from "../source/faqData.js";
import { showLevel1, showSearchResults, resetToLevel1, initFaq } from "./Components/FAQ-Panel/FAQ.js";
import { searchInFaq } from "./Components/faqSearch/faqSearchInput.js";
import { renderCategories } from "./Components/FAQ-Panel/FAQ.js";


document.addEventListener('DOMContentLoaded', function () {
    const chatButton = document.getElementById('chatButton');
    const chatWindow = document.getElementById('chatWindow');
    const chatWindow2 = document.getElementById('chatWindow2');
    const faqPanel = document.getElementById('faqPanel');
    const closeChat = document.getElementById('closeChat');
    const chatBody = document.getElementById('chatBody');
    const userInfoForm = document.getElementById('userInfoForm');
    const saveUserInfoBtn = document.getElementById('saveUserInfo');
    const lastNameInput = document.getElementById('userLastName');
    const emailInput = document.getElementById('userEmail');
    const messageInputWrapper = document.getElementById('messageInputWrapper');
    const attachBtn = document.getElementById('attachBtn');
    const fileInput = document.getElementById('fileInput');
    const faqCloseBtn = document.getElementById('faqCloseBtn');
    const faqFooter = document.getElementById('faq-footer');

    // باز کردن پنجره چت
    chatButton.addEventListener('click', function () {
        chatWindow.style.display = 'flex';
        chatWindow2.style.display = 'none';
        faqPanel.style.display = 'flex';
        chatButton.style.display = 'none';
        messageInput.focus();
    });

    // بستن پنجره چت
    closeChat.addEventListener('click', function () {
        chatWindow2.style.display = 'none';
        faqPanel.style.display = 'flex';
        // closebutton.classList.add("hidden");
    });


    // Auto scroll to bottom
    const chatMessages = document.querySelector('.chat-messages');
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Handle send message
    const messageInput = document.querySelector('.message-input textarea');
    const sendButton = document.querySelector('.message-input button:last-child');

    //تغییر رنگ دکمه ارسال

    messageInput.addEventListener('input', () => {
  if (messageInput.value.trim() !== '') {
    sendButton.classList.add('active');
    sendButton.disabled = false;
  } else {
    sendButton.classList.remove('active');
    sendButton.disabled = true;
  }
});

sendMessage() 

    sendButton.addEventListener('click', sendMessage);

    messageInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Simulate typing indicator
    setInterval(() => {
        const lastMessage = document.querySelector('.message.received:last-child');
        if (lastMessage && lastMessage.querySelector('.status-indicator')) {
            lastMessage.querySelector('.status-indicator').classList.toggle('offline');
        }
    }, 3000);


// بررسی اینکه قبلاً اطلاعات ذخیره شده یا نه
const savedUser = JSON.parse(localStorage.getItem('chat_user'));

if (savedUser && savedUser.lastName && savedUser.email) {
    enableChat();
} else {
    disableChat();
}

saveUserInfoBtn.addEventListener('click', function () {
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();

    if (!lastName || !email) {
        alert('لطفاً نام خانوادگی و ایمیل را وارد کنید');
        return;
    }

    const userData = { lastName, email };
    // localStorage.setItem('chat_user', JSON.stringify(userData));

    enableChat();
});

function enableChat() {
    userInfoForm.style.display = 'none';
    messageInputWrapper.style.display= 'block'
    messageInputWrapper.style.display= 'flex'
    // messageInputWrapper.classList.remove('disabled');
    // messageInputWrapper.querySelector('#messageInput').disabled = false;
    // messageInputWrapper.querySelector('#sendButton').disabled = false;
}

function disableChat() {
    // userInfoForm.style.display = 'flex';
    // messageInputWrapper.classList.add('disabled');
    // messageInputWrapper.querySelector('#messageInput').disabled = true;
    // messageInputWrapper.querySelector('#sendButton').disabled = true;
     userInfoForm.style.display = 'flex';
    messageInputWrapper.style.display= 'none'
    
}


//ذخیره و لود لایک/دیسلایک از localStorage
function saveFeedback(id, data) {
    localStorage.setItem('feedback_' + id, JSON.stringify(data));
}

function loadFeedback(id, messageEl) {
    const saved = localStorage.getItem('feedback_' + id);
    if (!saved) return;

    const data = JSON.parse(saved);

    messageEl.querySelector('.like-count').innerText = data.likes;
    messageEl.querySelector('.dislike-count').innerText = data.dislikes;

    if (data.userAction === 'like') {
        messageEl.querySelector('.like-btn').classList.add('active');
    }

    if (data.userAction === 'dislike') {
        messageEl.querySelector('.dislike-btn').classList.add('active');
    }
}

//ارسال بازخورد به سرور (با fetch)
function sendFeedbackToServer(messageId, type) {
    fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            messageId,
            feedback: type
        })
    }).catch(() => {
        console.log('خطا در ارسال بازخورد به سرور');
    });
}

//هندل کامل Like / Dislike / Copy (همه با هم
chatBody.addEventListener('click', function (e) {
    const btn = e.target;
    const messageEl = btn.closest('.message');
    if (!messageEl) return;

    // 👍 Like
    if (btn.classList.contains('like-btn')) {
        const dislikeBtn = messageEl.querySelector('.dislike-btn');

        btn.classList.toggle('active');
        dislikeBtn.classList.remove('active');
    }

    // 👎 Dislike
    if (btn.classList.contains('dislike-btn')) {
        const likeBtn = messageEl.querySelector('.like-btn');

        btn.classList.toggle('active');
        likeBtn.classList.remove('active');
    }

    // 📋 Copy to clipboard
    if (btn.classList.contains('copy-btn')) {
        const text = messageEl.querySelector('.message-bubble p').innerText;

        navigator.clipboard.writeText(text).then(() => {
            btn.innerText = '✅ Copy to clipboard';
            setTimeout(() => btn.innerText = '📋', 1000);
        });
    }

});

//////////////////////////////////////////////////////////////////////////////

// renderCategories()
initFaq()


faqFooter.addEventListener('click' , function () {
    chatWindow2.style.display = "block"
    faqPanel.style.display = "none"
})


// باز کردن پنل FAQ از چت
openFaqFromChat.addEventListener('click', function () {
    openFaqPanel();
    resetToLevel1();
});

// بستن پنل FAQ
faqCloseBtn.addEventListener('click', closeFaqPanel);

// // // دکمه بازگشت
// faqBackBtn.addEventListener('click', goBack);

// باز کردن پنل FAQ
function openFaqPanel() {
    faqPanel.classList.add('active');
}

// بستن پنل FAQ
function closeFaqPanel() {
    faqPanel.classList.remove('active');
    chatWindow.style.display = 'none'
    chatButton.style.display = 'block'
    faqSearchInput.value = "";   // پاک شدن جستجو
    setTimeout(resetToLevel1, 400);

}

// showLevel1()

//////////////////////////////////////////////////////////////قابلیت جستجو

const faqSearchInput = document.getElementById("faqSearchInput");

faqSearchInput.addEventListener("input", function () {
    const keyword = this.value.trim().toLowerCase();

    if (keyword.length < 1) {
        resetToLevel1();
        return;
    }

    let allResults = [];

    Object.values(faqData).forEach(category => {
        searchInFaq(category, keyword, allResults);
    });

    showSearchResults(allResults, keyword);
});

});






    // // بستن پنجره با کلیک خارج از آن (اختیاری)
    // document.addEventListener('click', function (event) {
    //     if (!chatWindow.contains(event.target) && !chatButton.contains(event.target) && chatWindow.style.display === 'flex') {
    //         chatWindow.style.display = 'none';
    //         chatButton.style.display = 'block';
    //         // closebutton.classList.add("hidden");
    //     }
    // });