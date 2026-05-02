import React from "react";
const Navbar = ()=>{
    return(
        <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-3 flex justify-between itens-center">
            <h1 className="text-lg font-semibold">MyAPP</h1>
            <div className="space-x-4">
                <a href="#" className="hover:text gray-300">Home</a>
                <a href="#" className="hover:text gray-300">About</a>
                <a href="#" className="hover:text gray-300">Contact</a>
            </div>

        </nav>
    )
}
export default Navbar;
