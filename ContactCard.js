import React, { useState } from "react";

function ContactCard({ contact, deleteContact, editContact }) {
  const [editMode, setEditMode] = useState(false);
  const [data, setData] = useState(contact);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const save = () => {
    editContact(data);
    setEditMode(false);
  };

  return (
    <div className="card">
      <img
        src={data.avatar || "https://www.shutterstock.com/image-vector/3d-business-people-man-woman-260nw-2384601391.jpg"}
        alt="avatar"
      />

      {editMode ? (
        <>
          <input name="name" value={data.name} onChange={handleChange} />
          <input name="company" value={data.company} onChange={handleChange} />
          <input name="phone" value={data.phone} onChange={handleChange} />
          <input name="email" value={data.email} onChange={handleChange} />
          <textarea name="bio" value={data.bio} onChange={handleChange} />

          <button onClick={save}>Save</button>
        </>
      ) : (
        <>
          <h3>{data.name}</h3>
          <p>{data.company}</p>
          <p>{data.phone}</p>
          <p>{data.email}</p>
          <p>{data.bio}</p>

          <div>
            <button onClick={() => setEditMode(true)}>Edit</button>
            <button onClick={() => deleteContact(contact.id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default ContactCard;