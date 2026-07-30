import { useState } from "react";

function ComplaintFormFields({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    block: "",
    floor: "",
    room: "",
    emergency: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Submit Complaint</h2>

      <input
        type="text"
        name="title"
        placeholder="Complaint Title"
        value={formData.title}
        onChange={handleChange}
      />

      <br /><br />

      <textarea
        name="description"
        placeholder="Describe your issue"
        rows="5"
        value={formData.description}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="block"
        placeholder="Block"
        value={formData.block}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="floor"
        placeholder="Floor"
        value={formData.floor}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="room"
        placeholder="Room Number"
        value={formData.room}
        onChange={handleChange}
      />

      <br /><br />

      <label>
        <input
          type="checkbox"
          name="emergency"
          checked={formData.emergency}
          onChange={handleChange}
        />

        Emergency Complaint
      </label>

      <br /><br />

      <button type="submit">
        Submit Complaint
      </button>

    </form>
  );
}

export default ComplaintFormFields;