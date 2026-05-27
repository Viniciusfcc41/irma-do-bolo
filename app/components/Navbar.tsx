"use client"
import Link from "next/link";

const Navbar = () => {
    return(
        <nav className="flex fixed w-full h-[10vh] z-10 bg-[#fef8f9] shadow-lg items-center justify-between px-6 box-border">
            <img src="./IrmaDoBolo.png" className="w-[70px] h-auto"/>
            <ul className="flex items-center justify-center gap-4">
                <Link href="/"> <li className=" box-border duration-200 text-[#f8698d] hover:text-[#ff3769] border-b-2 border-transparent hover:border-b-[#ff3769] hover:cursor-pointer font-medium text-xl">Início</li> </Link>
                <Link href="/produtos"><li className=" box-border duration-200  text-[#f8698d] hover:text-[#ff3769] border-b-2 border-transparent hover:border-b-[#ff3769] hover:cursor-pointer font-medium text-xl">Produtos</li></Link>
                <li className=" box-border duration-200  text-[#f8698d] hover:text-[#ff3769] border-b-2 border-transparent hover:border-b-[#ff3769] hover:cursor-pointer font-medium text-xl">Contato</li>
                <button className="bg-[#f8698d] border-transparent border-2 hover:border-[#f8698d] text-white rounded-full px-4 font-medium py-1 cursor-pointer text-xl duration-500 hover:bg-[#ff3769]">Reserve seu pedido!</button>


            </ul>
        </nav>
    )
}

export default Navbar;
