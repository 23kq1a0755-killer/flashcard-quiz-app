
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 25px 15px;
}

.container {
    width: 100%;
    max-width: 650px;
    background: white;
    padding: 30px;
    border-radius: 18px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

header {
    text-align: center;
    margin-bottom: 30px;
}

header h1 {
    color: #333;
    margin-bottom: 10px;
}

header p {
    color: #777;
}

.card-info {
    text-align: right;
    margin-bottom: 12px;
    color: #666;
    font-size: 14px;
}

.flashcard {
    min-height: 200px;
    background: #f1f2ff;
    border: 2px solid #dedfff;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 25px;
    text-align: center;
    gap: 20px;
}

.flashcard h2 {
    color: #667eea;
    font-size: 22px;
}

.flashcard p {
    font-size: 20px;
    color: #333;
    line-height: 1.5;
}

button {
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
    transition: 0.3s;
}

button:hover {
    opacity: 0.85;
    transform: translateY(-2px);
}

.answer-btn {
    width: 100%;
    margin-top: 18px;
    background: #667eea;
    color: white;
    font-weight: bold;
}

.navigation {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    margin: 20px 0 30px;
}

.navigation button {
    background: #333;
    color: white;
    flex: 1;
}

button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
}

.manage-section {
    border-top: 1px solid #ddd;
    padding-top: 25px;
}

.manage-section h2 {
    margin-bottom: 18px;
    color: #333;
}

input,
textarea {
    width: 100%;
    padding: 13px;
    margin-bottom: 12px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 15px;
    font-family: inherit;
}

textarea {
    min-height: 90px;
    resize: vertical;
}

.manage-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.manage-buttons button {
    flex: 1;
    min-width: 120px;
    color: white;
}

#add-btn {
    background: #28a745;
}

#edit-btn {
    background: #f0ad4e;
}

#delete-btn {
    background: #dc3545;
}

#message {
    margin-top: 15px;
    color: #28a745;
    font-size: 14px;
    text-align: center;
}

footer {
    text-align: center;
    color: #888;
    margin-top: 25px;
    font-size: 13px;
}

@media (max-width: 480px) {
    .container {
        padding: 20px;
    }

    header h1 {
        font-size: 23px;
    }

    .manage-buttons {
        flex-direction: column;
    }

    .navigation button {
        padding: 12px 8px;
    }
}
