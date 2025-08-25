import React from 'react'


const withBorder=(WrappedComponent)=>{
    return (props)=>{
        return(
            <div style={{border: "2px solid blue", padding:"10px", borderRadius:"8px"}}>
                <WrappedComponent {...props} />
            </div>
        )
    }
}

const Message=({text})=>{
    return <h2>{text}</h2>
}

const MessageWithBorder=withBorder(Message);
const Example = () => {
  return (
    <div>
        <MessageWithBorder text="Hello, this is inside a HOC"/>
    </div>
  )
}

export default Example