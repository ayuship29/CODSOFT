"user client"
import React from "react";

export default function  Footer(){
    return(
       <footer className="w-full py-5 text-center text-sm text-gray-200 bg-gradient-to-br from-blue-500 to-black">
      &copy; {new Date().getFullYear()} Ayushi Prajapati. All rights reserved. <span className="block mt-1">#FutureSDE</span>
    </footer>
    );

}