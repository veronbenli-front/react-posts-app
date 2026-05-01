import React from 'react'
import MyInput from '../components/UI/input/MyInput'
import MyButton from '../components/UI/button/MyButton'

const Login = () => {
  return (
    <div>
        <h1>Вход</h1>
        <form>
            <MyInput type="text" placeholder="Введите логин" />
            <MyInput type="password" placeholder="Введите пароль" />
            <MyButton type="submit">Войти</MyButton>
        </form>
    </div>
  )
}

export default Login