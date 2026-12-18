import './App.css'
import Card from './components/Card'

function App() {

  // let myObj = {
  //   username : "Hitesh",
  //   age:21
  // }

  return (
    <>
      <h1 className='bg-green-300 p-4 rounded-xl' >Tailwind  test</h1>
      <Card value="Hitesh" bynText="Read more"  />
      <Card value="OM" bynText="CLick me"/>
      <Card value="Saket"/>

      
    </>
  )
}

export default App
