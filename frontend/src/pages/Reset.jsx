import bg from "../assets/background1.png"

function Reset() {
return (
<div
style={{
minHeight: "100vh",
backgroundImage: `url(${bg})`,
backgroundSize: "cover",
backgroundPosition: "center"
}}
className="d-flex justify-content-center align-items-center"
>
<div className="card p-4 shadow" style={{width: "350px", borderRadius: "15px"}}>
<h4 className="text-center mb-3">Reset Password</h4>
    <input type="email" className="form-control mb-3" placeholder="Email" />
    <input type="password" className="form-control mb-3" placeholder="Password Baru" />
    <input type="password" className="form-control mb-3" placeholder="Konfirmasi Password" />

    <button className="btn btn-info w-100">Reset</button>
  </div>
</div>
)
}

export default Reset