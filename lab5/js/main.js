class UserData {
    constructor(login, password, agreement) {
        this.login = login;
        this.password = password;
        this.agreement = agreement;
    }

    print() {
        console.log('========== ДАННЫЕ ПОЛЬЗОВАТЕЛЯ ==========');
        console.log('Логин:    ' + this.login);
        console.log('Пароль:   ' + '*'.repeat(this.password.length));
        console.log('Согласие: ' + (this.agreement ? 'Да' : 'Нет'));
        console.log('=========================================');
    }

    toJSON() {
        return {
            login: this.login,
            password: this.password,
            agreement: this.agreement
        };
    }
}


const form = document.getElementById('registration-form');


if (form) {
    const loginInput = document.getElementById('login');
    const passwordInput = document.getElementById('password');
    const agreementInput = document.getElementById('agreement');
    const loginHint = document.getElementById('login-hint');
    const passwordHint = document.getElementById('password-hint');
    const agreementHint = document.getElementById('agreement-hint');

    function validateLogin() {
        const value = loginInput.value.trim();
        if (value.length === 0) {
            loginHint.textContent = 'Введите логин';
            loginHint.className = 'form__hint form__hint--error';
            return false;
        }
        if (value.length < 3) {
            loginHint.textContent = 'Логин должен содержать минимум 3 символа';
            loginHint.className = 'form__hint form__hint--error';
            return false;
        }
        loginHint.textContent = 'Логин подходит';
        loginHint.className = 'form__hint form__hint--success';
        return true;
    }

    function validatePassword() {
        const value = passwordInput.value;
        if (value.length === 0) {
            passwordHint.textContent = 'Введите пароль';
            passwordHint.className = 'form__hint form__hint--error';
            return false;
        }
        if (value.length < 6) {
            passwordHint.textContent = 'Пароль должен содержать минимум 6 символов';
            passwordHint.className = 'form__hint form__hint--error';
            return false;
        }
        passwordHint.textContent = 'Пароль надёжен';
        passwordHint.className = 'form__hint form__hint--success';
        return true;
    }

    function validateAgreement() {
        if (!agreementInput.checked) {
            agreementHint.textContent = 'Необходимо согласие на обработку данных';
            agreementHint.className = 'form__hint form__hint--error';
            return false;
        }
        agreementHint.textContent = 'Согласие получено';
        agreementHint.className = 'form__hint form__hint--success';
        return true;
    }

   
    loginInput.addEventListener('input', validateLogin);
    passwordInput.addEventListener('input', validatePassword);
    agreementInput.addEventListener('change', validateAgreement);

    
    form.addEventListener('submit', async function (event) {
        event.preventDefault(); 

        
        const isLoginValid = validateLogin();
        const isPasswordValid = validatePassword();
        const isAgreementValid = validateAgreement();

        if (!isLoginValid || !isPasswordValid || !isAgreementValid) {
            return; 
        }

        const user = new UserData(
            loginInput.value.trim(),
            passwordInput.value,
            agreementInput.checked
        );
        user.print(); 

        try {
            
            const response = await fetch('http://127.0.0.1:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user.toJSON())
            });

            if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status);

            const result = await response.json();
            console.log('Ответ сервера:', result);
            alert('Данные отправлены! Смотри консоль.');

            
            form.reset();
            loginHint.textContent = '';
            passwordHint.textContent = '';
            agreementHint.textContent = '';
        } catch (error) {
            console.error('Ошибка отправки:', error);
            alert('Не удалось отправить данные. Проверь, запущен ли mock-json-server.');
        }
    });
}


async function loadGames() {
    const tbody = document.getElementById('games-tbody');
    
    
    if (!tbody) return;

    try {
        
        const response = await fetch('http://127.0.0.1:8000/games');
        
        if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status);

        const result = await response.json();
        const games = result.data; 
        
        
        tbody.innerHTML = '';

        games.forEach(game => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="table__cell table__cell--left">${game.name}</td>
                <td class="table__cell table__cell--center">${game.genre}</td>
                <td class="table__cell table__cell--right">${game.online}</td>
            `;
            tbody.appendChild(tr);
        });

        console.log('Таблица обновлена:', new Date().toLocaleTimeString());
    } catch (error) {
        console.error('Ошибка загрузки игр:', error);
        tbody.innerHTML = `
            <tr>
                <td colspan="3" class="table__cell" style="color: var(--color-accent); text-align: center;">
                    Не удалось загрузить данные. Проверь соединение с сервером.
                </td>
            </tr>
        `;
    }
}

loadGames();

setInterval(loadGames, 300000);