import { useEffect, useState } from "react";

const API_BASE = "/api";

export default function SignupForm() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState("READY");
  const [signups, setSignups] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");

  const validate = (data) => {
    const errors = {};

    if (!data.name.trim()) errors.name = "Name Required";
    if (!data.email.includes("@")) errors.email = "Invalid Email";
    if (data.phone.replace(/\D/g, "").length !== 10) {
      errors.phone = "10-digit Phone Required";
    }
    if (!data.category) errors.category = "Category Required";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const fetchSignups = async (category = "") => {
    try {
      const url = category ? `${API_BASE}/signups?category=${category}` : `${API_BASE}/signups`;
      const res = await fetch(url);
      const data = await res.json();
      setSignups(data);
    } catch {
      setSaveStatus("ERROR");
    }
  };

  useEffect(() => {
    fetchSignups();
  }, []);

  const handleChange = (e) => {
    const updatedFields = {
      ...fields,
      [e.target.name]: e.target.value,
    };

    setFields(updatedFields);
    validate(updatedFields);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate(fields)) return;

    setSaveStatus("SAVING");

    try {
      const res = await fetch(`${API_BASE}/signups`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fields),
      });

      if (!res.ok) throw new Error("Save failed");

      setSaveStatus("SUCCESS");
      setFields({ name: "", email: "", phone: "", category: "" });
      setFieldErrors({});
      fetchSignups(filterCategory);
    } catch {
      setSaveStatus("ERROR");
    }
  };

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setFilterCategory(value);
    fetchSignups(value);
  };

  const formIsValid =
    fields.name &&
    fields.email &&
    fields.phone &&
    fields.category &&
    Object.keys(fieldErrors).length === 0;

  return (
    <div className="signup-section">
      <h2>Controlled Signup Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="name"
            placeholder="Name"
            value={fields.name}
            onChange={handleChange}
          />
          {fieldErrors.name && <p style={{ color: "red" }}>{fieldErrors.name}</p>}
        </div>

        <div>
          <input
            name="email"
            placeholder="Email"
            value={fields.email}
            onChange={handleChange}
          />
          {fieldErrors.email && <p style={{ color: "red" }}>{fieldErrors.email}</p>}
        </div>

        <div>
          <input
            name="phone"
            placeholder="Phone"
            value={fields.phone}
            onChange={handleChange}
          />
          {fieldErrors.phone && <p style={{ color: "red" }}>{fieldErrors.phone}</p>}
        </div>

        <div>
          <select name="category" value={fields.category} onChange={handleChange}>
            <option value="">Select Category</option>
            <option value="colors">Colors</option>
            <option value="football">Football</option>
            <option value="college">College</option>
          </select>
          {fieldErrors.category && <p style={{ color: "red" }}>{fieldErrors.category}</p>}
        </div>

        <button type="submit" disabled={!formIsValid || saveStatus === "SAVING"}>
          {saveStatus === "SAVING" ? "Saving..." : "Submit"}
        </button>
      </form>

      <p>Status: {saveStatus}</p>

      <hr />

      <h3>Saved Signups</h3>

      <label>Filter by Category: </label>
      <select value={filterCategory} onChange={handleFilterChange}>
        <option value="">All</option>
        <option value="colors">Colors</option>
        <option value="football">Football</option>
        <option value="college">College</option>
      </select>

      {signups.map((signup) => (
        <div key={signup.id}>
          <p>
            {signup.name} | {signup.email} | {signup.phone} | {signup.category}
          </p>
        </div>
      ))}
    </div>
  );
}