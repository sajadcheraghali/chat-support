const chatMessages = document.querySelector('.chat-messages');

  export function sendMessage() {
        const message = messageInput.value.trim();
        if (message) {  // فقط وقتی پیام غیرخالی است
            const messageElement = document.createElement('div');
            messageElement.className = 'message sent';
            messageElement.innerHTML = `
                    <div class="message-bubble">
                        <p>${message}</p>
                    </div>
                    <span class="message-time">Just now</span>
                `;

            document.querySelector('.chat-messages').appendChild(messageElement);
            messageInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // شبیه‌سازی پاسخ پس از 1 ثانیه
            setTimeout(function () {
                const replyDiv = document.createElement('div');
                replyDiv.className = 'message received';
                replyDiv.innerHTML = `
                        <div class="message-bubble">
                            <p>پیام شما دریافت شد. پشتیبان به زودی پاسخ می‌دهد.</p>
                        </div>
                       <div class="message-actions">
                            <button class="like-btn">👍</button>
                           

                            <button class="dislike-btn">👎</button>
                            

                            <button class="copy-btn">📋</button>
                            
                        </div>
                        <span class="message-time">Just now</span>
                    `;
                chatMessages.appendChild(replyDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
            sendButton.classList.remove('active');
        }
        
    }