describe('Проверка авторизации', function () {

   it('1. Позитивный Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверяю цвет кнопка восстановить пароль
        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин 
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Кликнули по кнопке войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверили что авторизация успешна наличием текста
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })
    
   it('2. Логика восстановления пароля', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').click(); // Кликнули по кнопке "Забыли пароль?"
        cy.get('#mailForgot').type('german@dolnikov.ru'); // Ввели любой логин 
        cy.get('#restoreEmailButton').click(); // Кликнули по кнопке "Отправить код"
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); // Проверили что есть текст "Успешно ..."
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })

    it('3. Негативный, правильный логин и НЕ правильный пароль', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин 
        cy.get('#pass').type('qa_one_love111'); // Ввели неверный пароль
        cy.get('#loginButton').click(); // Кликнули по кнопке войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверили что авторизация не успешна
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })

    it('4. Негативный, НЕ правильный логин и правильный пароль', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#mail').type('germannn@dolnikov.ru'); // Ввели неверный логин 
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Кликнули по кнопке войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверили что авторизация не успешна
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })

    it('5. Негативный, Вводим логин без @', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#mail').type('germandolnikov.ru'); // Ввели верный логин, но без @ 
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Кликнули по кнопке войти
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // Проверили что авторизация не успешна
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })

    it('6. Вводим логин с заглавными буквами', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#mail').type('GerMan@dolnikov.ru'); // Ввели верный логин, но с использованием заглавных букв
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Кликнули по кнопке войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверили что авторизация успешна
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверили что крестик виден пользователю
    })

    

    })
