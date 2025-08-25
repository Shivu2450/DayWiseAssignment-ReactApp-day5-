import React from 'react'

const withAuth=(WrappedComponent)=>{
    return function AuthComponent(props){
        const isLoggedIn=props.isLoggedIn;
        if(!isLoggedIn){
            return <h2>Please Login to continue.</h2>
        }
        return <WrappedComponent{...props}/>
    }
}

const DashBoard=()=><h2>Welcome to Dashboard</h2>

const ProtectedDashBoard=withAuth(DashBoard)
const Example2 = () => {
  return (
    <div>
        <ProtectedDashBoard isLoggedIn={true}/>
    </div>
  )
}

export default Example2