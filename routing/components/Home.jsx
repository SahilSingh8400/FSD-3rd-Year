
import React from "react";
import { Link, Outlet } from "react-router-dom";

function HomePage() {
    return (
        <div>
            <h1>Welcome to the Home Page</h1>

            <nav>
                <ul>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/registration">Registration</Link>
                    </li>
                </ul>
            </nav>
            <Outlet></Outlet>
        </div>
    );
}

export default HomePage;
