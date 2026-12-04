export default function Homepage() {
    return (
        <>
            <div>
                <div style={{ display: "flex",alignItems:"center" , justifyContent: "space-between", padding:"50px"}}>
                    <h4>Drive</h4>
                    <input type="text" placeholder="search..."></input>
                    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <h4>+</h4>
                        <button>log-out</button>
                    </div>
                </div>
                <div style={{padding:"50px"}}>
                    <h4>Home</h4>
                    <h4>Star</h4>
                    <h4>Recent added</h4>
                    <h4>Archive</h4>
                    <h4>Saved</h4>
                    <h4>Trash</h4>
                    <h4>Storage</h4>
                    <h6>Privacy . Terms . Policy</h6>
                </div>
            </div>
        </>
    )
}