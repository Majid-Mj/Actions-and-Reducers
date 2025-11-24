import { useDispatch, useSelector } from "react-redux";
import { fetchComments } from "./FetchSlice";
import { useEffect } from "react";

export default function Comments() {
  const dispatch = useDispatch();

  // FIXED selector
  const { user, loading, error } = useSelector((state) => state.user);


  useEffect(() => {
    if (user.length === 0) {
      dispatch(fetchComments());
    }
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
    <div>
       
    </div>
    <ul>
      {user.map((c) => (
        <li key={c.id}>{c.username}<span style={{marginLeft:"10px", marginBottom:"30px"}}></span>-{c.email}</li>
      ))}
    </ul>
    </div>
  );
}
