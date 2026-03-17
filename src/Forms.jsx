import React, { useState } from "react";

export default function Forms() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("firstName", formData.firstName);
    formDataToSend.append("lastName", formData.lastName);
    formDataToSend.append("email", formData.email);

    try {
      await fetch("https://script.google.com/macros/s/AKfycbzgAYBcnpC3QOF2sjCXNp9cl4t45vSQSE8-bqDmLeV_BRfvcrkit1JglsTf62ay75-vYw/exec", {
        method: "POST",
        body: formDataToSend,
      });

      alert("Données envoyées !");
      setFormData({ firstName: "", lastName: "", email: "" });
    } catch (error) {
      alert("Erreur lors de l'envoi");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        First Name:
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <label>
        Last Name:
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <button type="submit">Envoyer</button>
    </form>
  );
}
