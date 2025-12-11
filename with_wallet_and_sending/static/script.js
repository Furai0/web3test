// Этот код выполняется в браузере, когда загружается страница.

// Функция для отправки POST-запроса на сервер
async function postJson(url) {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({}) // тело нам не нужно, но fetch ожидает что-то
    });

    if (!response.ok) {
        throw new Error("Ошибка запроса: " + response.status);
    }

    return await response.json();
}

// Функция для обработки нажатия первой кнопки
// Функция для обработки нажатия первой кнопки
async function handleClick1() {
    try {
        // 1. Логика бекенда как и была
        const data = await postJson("/click1");
        // Обновляем текст счётчика на странице
        const counter1Span = document.getElementById("counter1");
        counter1Span.textContent = data.counter1;

        // 2. Проверяем, доступен ли MetaMask
        if (typeof window.ethereum === "undefined") {
            alert("MetaMask не найден. Установите расширение MetaMask в браузер.");
            return;
        }

        // 3. Запрашиваем подключение кошелька (если ещё не подключен)
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });
        const from = accounts[0];

        // 4. Адрес получателя
        const to = "0x1234567890abcdef1234567890abcdef12345678"; // замените на нужный адрес

        // 5. КОНКРЕТНАЯ СУММА ПЕРЕВОДА
        // ⬇️⬇️⬇️ ИМЕННО ЗДЕСЬ УКАЗЫВАЕТСЯ СУММА В ETH ⬇️⬇️⬇️
        const amountInEth = "0.01"; // <<< ВОТ ЗНАЧЕНИЕ СУММЫ ПЕРЕВОДА (например, 0.01 ETH)
        // ⬆️⬆️⬆️ Можете менять amountInEth по своему усмотрению ⬆️⬆️⬆️

        // 6. Переводим ETH в wei и в hex-строку
        const valueWei = BigInt(parseFloat(amountInEth) * 1e18).toString(16);

        // 7. Формируем и отправляем транзакцию через MetaMask
        const txHash = await window.ethereum.request({
            method: "eth_sendTransaction",
            params: [{
                from,
                to,
                value: "0x" + valueWei
            }]
        });

        console.log("Транзакция отправлена, hash:", txHash);
    } catch (error) {
        console.error("Ошибка при нажатии кнопки 1 или при переводе:", error);
        alert("Произошла ошибка при выполнении операции. Подробности в консоли.");
    }
}


// Функция для подключения MetaMask и обработки нажатия второй кнопки
async function handleClick2() {
    // Сначала увеличим счётчик на сервере
    try {
        const data = await postJson("/click2");
        const counter2Span = document.getElementById("counter2");
        counter2Span.textContent = data.counter2;
    } catch (error) {
        console.error("Ошибка при нажатии кнопки 2 (счётчик):", error);
    }

    // Теперь попытаемся подключить MetaMask
    try {
        // Проверяем, доступен ли объект window.ethereum (MetaMask или другой провайдер)
        if (typeof window.ethereum === "undefined") {
            alert("MetaMask не найден. Установите расширение MetaMask в браузер.");
            return;
        }

        // Запрашиваем доступ к аккаунтам
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        // Берём первый аккаунт
        const account = accounts[0];

        // Показываем адрес на странице
        const walletAddressSpan = document.getElementById("wallet-address");
        walletAddressSpan.textContent = account;
    } catch (error) {
        console.error("Ошибка при подключении MetaMask:", error);
        alert("Не удалось подключить MetaMask: " + error.message);
    }
}

// Эта функция будет вызвана, когда HTML-документ полностью загружен и разобран
function init() {
    const btn1 = document.getElementById("btn1");
    const btn2 = document.getElementById("btn2");

    // Назначаем обработчики кликов
    btn1.addEventListener("click", handleClick1);
    btn2.addEventListener("click", handleClick2);
}

// Если мы подключили скрипт с defer, DOM уже готов, но на всякий случай:
document.addEventListener("DOMContentLoaded", init);
