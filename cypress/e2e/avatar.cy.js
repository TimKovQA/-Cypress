describe('Проверка покупки аватара', function () {

   it('1. Позитивный Верный пароль и верный логин', function () {
        cy.visit('https://pokemonbattle.ru/'); // Зашли на сайт
        cy.get('#k_email').type('USER_LOGIN'); // Ввели верный логин 
        cy.get('#k_password').type('USER_PASSWORD'); // Ввели верный пароль
        cy.get('.MuiButton-root').click(); // Кликнули по кнопке войти
        cy.wait(2000);
        cy.get('.header_card_trainer').click(); // Кликнули по кнопке своего тренера
        cy.wait(2000);
        cy.get('[data-qa="shop"]').click(); // Кликнули по кнопке сменить аватар
         cy.get('.available > button').first().click(); // Кликнули по кнопке купить аватар
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('5565555555555555'); // Вводим номер карты
        cy.get(':nth-child(1) > .style_1_base_input').type('0626'); // Вводим срок действия карты
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // Вводим код CVV 3 цифры
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('GERMAN DOLNIKOV'); // Имя держателя карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // Клик по кнопке оплатить
        cy.get('.style_1_base_input').type('56456'); // Вводим код из пуша
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // Клик по кнопке оплатить
        cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); //Проверяем текст об успехе покупки
        cy.get('.payment_status_top_title').should('be.visible'); // Текст виден пользователю 
    })
    
    })
