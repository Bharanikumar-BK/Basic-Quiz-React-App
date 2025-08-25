import { useNavigate } from "react-router-dom";

const Home = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (user.trim().length > 0) {
      navigate("/quiz"); 
    }
  };

  return (
    <div>
      <h1>Welcome to Quiz App</h1>
      <form onSubmit={handleSubmit}>
        <section>
          Enter your name:
          <input
            type="text"
            id="name"
            name="name"
            required
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
        </section>
        <br />
        <button disabled={user.trim().length === 0} type="submit">
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default Home;
