
import './style.css'
import Trash from '../assets/trash.svg'
import api from '../services/api'
import {  useEffect, useState, useRef } from 'react'

function Home() {

  const [users,setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers() {

    const usersFromApi = await api.get('/usuarios')

    setUsers(usersFromApi.data)

  }

  async function createUsers() {

    await api.post('/usuarios',{
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()

  }

  async function deleteUsers(id) {
  await api.delete(`/usuarios/${id}`)
  getUsers()

  }

  useEffect(() => {
    getUsers()
  }, [])


  //html
  return (
    <div className="container">

      <form>
        <h1>Cadastro de usúarios</h1>
        <input name='name' placeholder='Nome' type='text' ref={inputName}></input>
        <input name='idade' placeholder='Idade' type='number' ref={inputAge}></input>
        <input name='email' placeholder='Email' type='email' ref={inputEmail}></input>
        <button type='button' onClick={createUsers}> Cadastrar </button>
      </form>

      {users.map((user) => (

        <div key={user._id || user.id} className='card'>
          <div>
            <p>Nome:<span>{user.name}</span></p>
            <p>Idade:<span>{user.age || user.idade}</span></p>
            <p>Email:<span>{user.email}</span></p>
          </div>
          <button onClick= {() => deleteUsers(user._id || user.id)}>
            <img src={Trash}></img>
          </button>
        </div>

      ))}

    </div>
  )
}

export default Home
