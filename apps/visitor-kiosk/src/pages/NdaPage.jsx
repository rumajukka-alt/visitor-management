import { useNavigate } from "react-router-dom";

export default function NdaPage() {

    const navigate = useNavigate();

    return (
        <div>

            <h1>NDA Agreement</h1>

            <p>
                Visitor NDA text appears here.
            </p>

            <button
                onClick={() => navigate("/signature")}
            >
                Accept NDA
            </button>

        </div>
    );
}