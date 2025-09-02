import { useQuery } from "@apollo/client";
import { useDispatch, useSelector } from "react-redux";
import { GET_USER_AND_NOTES } from "../graphql/queries/userQueries";
import { useEffect, useState } from "react";
import Note from "../components/Note";
// UI
import Button from "@mui/material/Button";
import { setNotes } from "../redux/features/userSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { userInfo, notes } = useSelector((state) => state.user);
  console.log(notes);
  const {
    data: userAndNotes,
    loading,
    error,
  } = useQuery(GET_USER_AND_NOTES, {
    variables: {
      userId: userInfo?.id,
    },
  });
  useEffect(() => {
    if (userAndNotes?.user?.notes) {
      localStorage.setItem("notes", JSON.stringify(userAndNotes.user.notes));
    }
  }, [userAndNotes, dispatch]);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading notes!</div>;
  return (
    <div>
      {userAndNotes?.user?.notes?.length === 0 && (
        <div className="flex items-center justify-center w-full h-screen">
          {/* Add Note Button */}
        </div>
      )}
      {userAndNotes?.user?.notes?.map((note) => (
        <div key={note.id} className="container mx-auto flex flex-wrap gap-2">
          <Note note={note} />

          <Button variant="contained" size="small">
            Primary
          </Button>
        </div>
      ))}
    </div>
  );
};

export default Home;
