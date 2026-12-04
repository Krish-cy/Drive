const Button=({clickfunction}:{clickfunction:React.MouseEventHandler<HTMLButtonElement>})=>{
    return(
        <>
        <button type="button" onClick={clickfunction}>submit</button>
        </>
    )
}

export {Button};