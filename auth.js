'use strict'

function setupAccountPreview(form) {
  const signup = form.dataset.mode === 'register'
  const fields = [...form.querySelectorAll('input')]
  const reveal = form.querySelector('.account-reveal')
  const password = form.querySelector('#account-password')
  const note = form.querySelector('.account-note')
  const message = note.querySelector('span')
  const initial = message.textContent

  function maskPassword(masked) {
    password.type = masked ? 'password' : 'text'
    reveal.setAttribute('aria-label', masked ? 'Показать пароль' : 'Скрыть пароль')
  }

  function validate(field) {
    const value = field.value.trim()
    let error = ''
    if (field.id === 'account-name' && !value) {
      error = 'Введите имя.'
    } else if (field.id === 'account-email' && (!value || !field.validity.valid)) {
      error = 'Введите адрес электронной почты, например name@example.com.'
    } else if (field === password) {
      if (!value) error = 'Введите пароль.'
      else if (signup && field.value.length < 8) error = 'Используйте не менее 8 символов.'
    }
    const errorText = document.getElementById(field.id + '-error')
    errorText.textContent = error
    errorText.hidden = !error
    field.setAttribute('aria-invalid', String(Boolean(error)))
    return !error
  }

  function clearFields() {
    form.reset()
    maskPassword(true)
  }

  window.addEventListener('pagehide', clearFields)
  reveal.addEventListener('click', () => maskPassword(password.type !== 'password'))
  form.addEventListener('input', ({ target }) => {
    if (note.classList.contains('reviewed')) {
      note.classList.remove('reviewed')
      message.textContent = initial
    }
    if (target.getAttribute('aria-invalid') === 'true') validate(target)
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const invalid = fields.filter((field) => !validate(field))
    if (invalid.length) {
      invalid[0].focus()
      return
    }
    clearFields()
    note.classList.add('reviewed')
    message.textContent = signup
      ? 'Это демонстрация. Профиль не создан. Введённые данные удалены.'
      : 'Это демонстрация. Вход не выполнен. Введённые данные удалены.'
    note.scrollIntoView({ block: 'nearest' })
  })

  reveal.hidden = false
  form.querySelector('[type=submit]').disabled = false
}

const accountPreview = document.querySelector('.account-form')
if (accountPreview) setupAccountPreview(accountPreview)
