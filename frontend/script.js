const API_URL = 'http://localhost:3000/api/articles';

// Завантаження статей при старті
document.addEventListener('DOMContentLoaded', function() {
    loadArticles();
});

// Завантаження списку статей
async function loadArticles() {
    try {
        const response = await fetch(API_URL);
        const articles = await response.json();
        displayArticles(articles);
    } catch (error) {
        console.error('Помилка завантаження статей:', error);
        document.getElementById('articles-list').innerHTML = '<p>Помилка завантаження статей</p>';
    }
}

function displayArticles(articles) {
    const articlesList = document.getElementById('articles-list');
    articlesList.innerHTML = '';

    if (articles.length === 0) {
        articlesList.innerHTML = '<p>Ще немає статей. Додайте першу!</p>';
        return;
    }

    articles.forEach((article) => {
        const articleDiv = document.createElement('div');
        articleDiv.className = 'article-preview';
        articleDiv.onclick = () => showArticleDetail(article.id);
        
        // Обробляємо переноси в попередньому перегляді
        const previewContent = article.content.replace(/\n/g, ' ').substring(0, 100);
        
        articleDiv.innerHTML = `
            <h3>${article.title}</h3>
            <p>${previewContent}...</p>
            <small>Натисніть для перегляду</small>
        `;
        
        articlesList.appendChild(articleDiv);
    });
}

// Показати головну сторінку
function showHome() {
    document.getElementById('articles-section').style.display = 'block';
    document.getElementById('add-article-section').style.display = 'none';
    document.getElementById('article-detail-section').style.display = 'none';
    document.getElementById('edit-article-section').style.display = 'none';
    loadArticles();
}

// Показати форму додавання
function showAddForm() {
    document.getElementById('articles-section').style.display = 'none';
    document.getElementById('add-article-section').style.display = 'block';
    document.getElementById('article-detail-section').style.display = 'none';
    document.getElementById('edit-article-section').style.display = 'none';
    
    document.getElementById('add-article-form').reset();
}

// Додати нову статтю
document.getElementById('add-article-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const title = document.getElementById('article-title').value;
    const content = document.getElementById('article-content').value;
    const image = document.getElementById('article-image').value;
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content, image })
        });
        
        if (response.ok) {
            alert('Статтю додано!');
            showHome();
        } else {
            alert('Помилка при додаванні статті');
        }
    } catch (error) {
        console.error('Помилка:', error);
        alert('Помилка при додаванні статті');
    }
});

// Показати деталі статті
async function showArticleDetail(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const article = await response.json();
        
        const articleDetail = document.getElementById('article-detail');
        
        let imageHTML = '';
        if (article.image) {
            imageHTML = `<img src="images/${article.image}" alt="${article.title}" class="article-image">`;
        }
        
        // Обробляємо переноси рядків
        const formattedContent = article.content.replace(/\n/g, '<br>');
        
        articleDetail.innerHTML = `
            <h2>${article.title}</h2>
            <p><small>Дата публікації: ${new Date(article.date).toLocaleDateString('uk-UA')}</small></p>
            ${imageHTML}
            <div class="article-content">${formattedContent}</div>
        `;
        
        articleDetail.setAttribute('data-id', id);
        
        document.getElementById('articles-section').style.display = 'none';
        document.getElementById('add-article-section').style.display = 'none';
        document.getElementById('article-detail-section').style.display = 'block';
        document.getElementById('edit-article-section').style.display = 'none';
    } catch (error) {
        console.error('Помилка:', error);
        alert('Помилка завантаження статті');
    }
}

// Редагувати статтю
async function editArticle() {
    const articleDetail = document.getElementById('article-detail');
    const id = articleDetail.getAttribute('data-id');
    
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const article = await response.json();
        
        document.getElementById('edit-article-id').value = id;
        document.getElementById('edit-article-title').value = article.title;
        document.getElementById('edit-article-content').value = article.content;
        document.getElementById('edit-article-image').value = article.image || '';
        
        document.getElementById('article-detail-section').style.display = 'none';
        document.getElementById('edit-article-section').style.display = 'block';
    } catch (error) {
        console.error('Помилка:', error);
        alert('Помилка завантаження статті для редагування');
    }
}

// Оновити статтю
document.getElementById('edit-article-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const id = document.getElementById('edit-article-id').value;
    const title = document.getElementById('edit-article-title').value;
    const content = document.getElementById('edit-article-content').value;
    const image = document.getElementById('edit-article-image').value;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content, image })
        });
        
        if (response.ok) {
            alert('Статтю оновлено!');
            showArticleDetail(id);
        } else {
            alert('Помилка при оновленні статті');
        }
    } catch (error) {
        console.error('Помилка:', error);
        alert('Помилка при оновленні статті');
    }
});

// Видалити статтю
async function deleteArticle() {
    if (confirm('Ви впевнені, що хочете видалити цю статтю?')) {
        const articleDetail = document.getElementById('article-detail');
        const id = articleDetail.getAttribute('data-id');
        
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                alert('Статтю видалено!');
                showHome();
            } else {
                alert('Помилка при видаленні статті');
            }
        } catch (error) {
            console.error('Помилка:', error);
            alert('Помилка при видаленні статті');
        }
    }
}