
import Lottie from "lottie-react";
import forbiddenAnimation from "../assets/forbidden.json";
import { Link } from "react-router";
const Forbidden = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <Lottie
        animationData={forbiddenAnimation}
        loop={false}
        className="w-48 h-48"
      />
      <h1 className="text-2xl sm:text-3xl font-bold text-red-500">
        You Are Forbidden to Access This Page
      </h1>
      <p className="text-base sm:text-lg text-gray-600 mt-2">
        Please contact the administrator if you believe this is an error.
      </p>
      <div className="my-4 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary text-black">
          Go to Home
        </Link>
        <Link className="btn btn-secondary" to="/dashboard">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Forbidden;