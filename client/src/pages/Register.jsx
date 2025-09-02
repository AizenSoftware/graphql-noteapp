import { useState } from "react";
import { useMutation } from "@apollo/client";
import { REGISTER } from "../graphql/mutations/userMutation";
import { toast } from "react-toastify";


const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [register, { data, loading, error }] = useMutation(REGISTER);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({
        variables: { name, email, password },
      });

      setName("");
      setEmail("");
      setPassword("");
      toast.success("Register successful!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Registration failed");
    }
  };
  return (
    <>
      <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-4">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-md"
            disabled={loading}
          >
            Register
          </button>
        </form>
        {error && <p className="text-red-500 text-center">{error.message}</p>}
      </div>
    </>
  );
};

export default Register;
