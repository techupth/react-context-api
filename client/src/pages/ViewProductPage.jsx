import { useNavigate, useParams } from "react-router-dom";
import products from "../data/products.js";
import { useUser } from "../context/UserContext.jsx";

function ViewProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const user = useUser();
  const product = products.find((p) => String(p.id) === String(id));
  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product?.name}</h2>
        <p>{product?.description}</p>
      </div>

      <div className="product-promotion-box">
        <h2>คุณคือสมาชิกในระดับ {user?.level} ดังนั้นคุณได้สิทธิพิเศษลด 50%</h2>
        <button onClick={() => alert("🥳🥳🥳🥳")}>กดรับสิทธิ</button>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
