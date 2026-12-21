import './App.css';
import NavSidebar from './homepage';
import Card5 from './card';

function App() {
  let myObj = {
    username: 'samir',
    age: 20
  }
  let newArray = [1,2,3,4]
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl'>Tailwind Test</h1>
      <NavSidebar></NavSidebar>
      <Card5 username="chaiaurcode" someObject= {myObj} somearay = {newArray}></Card5>
    </>
  )
}

export default App
