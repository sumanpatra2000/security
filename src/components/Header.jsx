import { Link } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton
} from "@asgardeo/react";

function Header() {
  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Home</Link>

      <SignedIn>
        {" "}
        | <Link to="/employees">Employee Management</Link>
        {" "}
        <SignOutButton />
      </SignedIn>

      <SignedOut>
        {" "}
        <SignInButton />
      </SignedOut>
    </div>
  );
}

export default Header;