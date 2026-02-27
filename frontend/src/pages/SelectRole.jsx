import { useNavigate, useLocation } from "react-router-dom";

function SelectRole() {
  const navigate = useNavigate();
  const location = useLocation();

  const { fullName, phone } = location.state;

  const handleRole = (role) => {
    navigate(`/register-${role}`, {
      state: { fullName, phone }
    });
  };

  return (
    <div className="role-buttons">
  <button onClick={() => handleRole("patient")}>Patient</button>
  <button onClick={() => handleRole("doctor")}>Doctor</button>
  <button onClick={() => handleRole("admin")}>Admin</button>
</div>
  );
}

export default SelectRole;