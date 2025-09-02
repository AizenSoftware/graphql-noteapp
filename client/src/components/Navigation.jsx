import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/features/userSlice";
import { useMutation } from "@apollo/client";
import { LOGOUT } from "../graphql/mutations/userMutation";
import { toast } from "react-toastify";
const Navigation = () => {
  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutUser] = useMutation(LOGOUT);
  const logoutHandler = async () => {
    try {
      const { data } = await logoutUser();
      dispatch(logout());
      navigate("/login");
      toast.success(data.logout.message, {
        position: "top-center",
        autoClose: 1000,
      });
    } catch (error) {
      console.log(error);
      toast.error(data.logout.error || error);
    }
  };
  return (
    <div className="container mx-auto bg-black/85 text-white flex justify-between items-center p-2 h-20">
      <Link to="/">Home</Link>
      {userInfo ? (
        <div className="flex items-center gap-x-5">
          <div>{userInfo?.name}</div>
          {/* ===>>>Cookie temizle */}
          <button onClick={logoutHandler}>Logout</button>
        </div>
      ) : (
        <div className="flex space-x-4">
          <Link to="/login">
            <button className="bg-blue-500 w-[6rem] text-white rounded-lg px-4 py-2 ">
              Login
            </button>
          </Link>
          <Link to="/register">
            <button className="bg-indigo-500 w-[6rem] text-white rounded-lg px-4 py-2 ">
              Register
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navigation;
