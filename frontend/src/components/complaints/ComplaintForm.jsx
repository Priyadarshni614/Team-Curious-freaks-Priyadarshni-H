import React from 'react';

const ComplaintForm = () => {
  return (
    <form className="complaint-form">
      <h3>Submit a Complaint</h3>
      <input type="text" placeholder="Title" />
      <textarea placeholder="Describe your issue" />
      <button type="submit">Submit</button>
    </form>
  );
};

export default ComplaintForm;
