import React, { useState } from "react";

function ContactForm({ addContact }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    avatar: "",
    bio: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addContact(form);

    setForm({
      name: "",
      company: "",
      phone: "",
      email: "",
      avatar: "",
      bio: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
      <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="avatar" placeholder="Avatar URL" value={form.avatar} onChange={handleChange} />
      <textarea name="bio" placeholder="Bio" value={form.bio} onChange={handleChange}></textarea>
      <input
  name="avatar"
  placeholder="https://www.shutterstock.com/image-vector/3d-business-people-man-woman-260nw-2384601391.jpg"
  value={form.avatar}
  onChange={handleChange}
/>

      <button type="submit">Add Contact</button>
    </form>
  );
}

export default ContactForm;