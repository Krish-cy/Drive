import { Button } from "@/component/button";



export default function Signup() {
    function ondone() {

    }
    return (
        <>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center" }}>
            <div style={{backgroundColor:"orange"}}>
                <h2>Drive</h2>
                <h4>Signup</h4>
                <h5>Email <br />
                    <input placeholder="email..." />
                </h5>
                <h5>Password <br />
                    <input placeholder="password" />
                </h5>
                <Button clickfunction={ondone} />
            </div>
            </div>
        </>
    )
}