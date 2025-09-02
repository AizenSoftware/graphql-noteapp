import React from "react";

const Note = ({ note }) => {
  return (
    <div className="flex flex-col gap-2 p-2 bg-black text-white rounded-md min-w-[20rem] max-w-[30rem] mt-4 text-left flex-1">
      <h1 className="text-2xl font-bold">{note.title}</h1>
      <p>{note.description}</p>
    </div>
  );
};

export default Note;
