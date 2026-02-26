import { useLocation, useNavigate } from "react-router-dom";
import "./RouterPath.css";

function RouterPath() {
  const location = useLocation();
  const datas = location?.state?.datass;
  console.log(typeof datas);
  console.log(datas);
const navigate = useNavigate()
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h1>First Router Page</h1>
        {
        Array.isArray(datas) &&
          datas.map((va) => {
            return (
              <div className="cart-item" key={va.name}>
                <h1>{va.name}</h1>
                <h1>{va.number}</h1>
              </div>
            );
          })}

          <button className="close-button" onClick={()=>navigate('/')}>click to Home</button>

        {/* <pre>{JSON.stringify(datas, null, 2)}</pre> */}
      </div>
    </div>
  );
}

export default RouterPath;
