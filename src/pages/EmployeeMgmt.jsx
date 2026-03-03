import { User, UserProfile } from "@asgardeo/react";

function EmployeeMgmt() {
  return (
    <div style={{ marginTop: "200px" }}>
      <h1>Employee Management</h1>
      <p>This page requires login.</p>

      {/* User Info Section */}
      <div style={{ marginTop: "30px" }}>
        <User>
          {({ email }) => (
            <h3>Welcome back, {email}</h3>
          )}
        </User>
      </div>

      {/* User Profile Component */}
      <div style={{ marginTop: "30px" }}>
        <UserProfile />
      </div>
    </div>
  );
}

export default EmployeeMgmt;