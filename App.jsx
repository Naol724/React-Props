import React from 'react'
import Header from './Components/Header/Header'
import User from './Components/User/User'
import UserA from './assets/data'
import UserFunction from './Components/User/UserFunction'


function App() {
  return (
    <div className="container gx-0 user-container">
      <Header/>
    
      { UserA.map(function(el){
        console.log(el)
        return (
            <UserFunction
            key={el.id}
              id={el.id} 
              name={el.name} 
              email={el.email} 
              age={el.age} 
              role={el.profession}
            />
          )
      })}

    </div>
  )
}

export default App