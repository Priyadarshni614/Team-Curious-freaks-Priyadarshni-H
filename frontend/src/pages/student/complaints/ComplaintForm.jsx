import ComplaintFormFields from "../../../components/forms/ComplaintFormFields";
import { createComplaint } from "../../../services/complaintService";
function ComplaintForm() {

 const handleComplaint = async (data) => {

    try{

        const id = await createComplaint(data);

        alert(`Complaint Submitted\nID : ${id}`);

        console.log(id);

    }
    catch(error){

        console.error(error);

        alert(error.message);

    }

};

  return (
    <div style={{ padding: "30px" }}>
      <ComplaintFormFields onSubmit={handleComplaint} />
    </div>
  );
}

export default ComplaintForm;