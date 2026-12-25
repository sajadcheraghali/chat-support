
export function searchInFaq(data, keyword, results = []) {
    // جستجو در سوال‌ها
    if (data.questions && data.questions.length) {
        data.questions.forEach(q => {
            if (
                q.question.toLowerCase().includes(keyword) ||
                q.answer.toLowerCase().includes(keyword)
            ) {
                results.push(q);
            }
        });
    }

    // جستجو در زیرسطح‌ها
    if (data.levels && data.levels.length) {
        data.levels.forEach(level => {
            searchInFaq(level, keyword, results);
        });
    }

    return results;
}



