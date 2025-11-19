describe ('Pruebas de la pagina TODO', () => {
    it('Agregar una tarea a la lista', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        cy.get('.new-todo').type('Comprar el pan{enter}')

        cy.get('.todo-list').contains('Comprar el pan')
    })
 })


 
   it('Marcar tarea como completada', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        cy.get('.new-todo').type('Comprar leche{enter}')

        cy.get('.todo-list li .toggle').click()

        cy.get('.todo-list li').should('have.class', 'completed')
    })


    it('Desmarcar tarea completada', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        cy.get('.new-todo').type('Comprar huevos{enter}')

        cy.get('.todo-list li .toggle').click() 

        cy.get('.todo-list li .toggle').click() 

        cy.get('.todo-list li').should('not.have.class', 'completed')
    })



     it('Editar tarea', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        cy.get('.new-todo').type('Comprar mantequilla{enter}')

        cy.get('.todo-list li label').dblclick()

        cy.get('.todo-list li .edit').clear().type('Comprar mantequilla y pan{enter}')

        cy.get('.todo-list li').should('contain', 'Comprar mantequilla y pan')
    })


     it('Borrar tarea', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        
        cy.get('.new-todo').type('Comprar frutas{enter}')

        
        cy.get('.todo-list li').each(($el) => {
            if ($el.text().includes('Comprar frutas')) {

                cy.wrap($el).trigger('mouseover')

                cy.wrap($el).find('.destroy').click({ force: true })
            }
        })

    })



    it('Filtrar tareas', () => {
        cy.visit('http://todomvc-app-for-testing.surge.sh/')

        
        cy.get('.new-todo').type('Estudiar{enter}')

        cy.get('.new-todo').type('Ir al gym{enter}')

        cy.get('.new-todo').type('Practicar cypress{enter}')

        
        cy.get('.todo-list li').contains('Estudiar').parent().find('.toggle').click()

        cy.get('.todo-list li').contains('Practicar cypress').parent().find('.toggle').click()

        
        cy.contains('Completed').click()

        cy.get('.todo-list li').should('have.length', 2)

        cy.get('.todo-list li').each(($el) => {

            cy.wrap($el).should('have.class', 'completed')
        })

        
        cy.contains('Active').click()

        cy.get('.todo-list li').should('have.length', 1)

        cy.get('.todo-list li').each(($el) => {

            cy.wrap($el).should('not.have.class', 'completed')
        })

        
        cy.contains('All').click()
        
        cy.get('.todo-list li').should('have.length', 3)
    })