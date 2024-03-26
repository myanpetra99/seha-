import Link from "next/link";
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className=" flex flex-col md:flex-row  bg-[#274760] p-11 md:p-11 text-white font-Poppins font-light">
      <div className="flex flex-col p-5 md:px-11">
        <h1 className=" font-bold text-[28px]">
          SEHA <span className="text-red-500">+</span>
        </h1>
        <h2 className="text-[16px] opacity-65">
          Providing the best healthcare services to you and your family
        </h2>
        <div className="flex mt-5">
          <FaTwitter className="text-white hover:text-[#307BC4] text-2xl mr-2" />
          <FaFacebook className="text-white hover:text-[#307BC4] text-2xl mr-2" />
          <FaInstagram className="text-white hover:text-[#307BC4] text-2xl mr-2" />
          <FaLinkedin className="text-white hover:text-[#307BC4] text-2xl mr-2" />
        </div>

      </div>
     <div className="grid grid-cols-2 md:grid-cols-4">
     <div className="flex flex-col space-y-2 md:space-y-5 px-5 mb-10">
        <h1 className="opacity-65 mb-2 " >Company</h1>
        <Link href="/about" className="text-white hover:text-[#307BC4]">About Us</Link>
        <Link href="/contact" className="text-white hover:text-[#307BC4]">Contact Us</Link>
        <a href="#" className="text-white hover:text-[#307BC4]">Careers</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Press</a>
      </div>
      <div className="flex flex-col space-y-2 md:space-y-5   px-5 mb-10">
        <h1 className="opacity-65 mb-2 ">Product</h1>
        <a href="#" className="text-white hover:text-[#307BC4]">Features</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Pricing</a>
        <a href="#" className="text-white hover:text-[#307BC4]">News</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Helpdesk</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Support</a>
      </div>
      <div className="flex flex-col space-y-2 md:space-y-5   px-5 mb-10">
        <h1 className="opacity-65 mb-2 ">Service</h1>
        <a href="#" className="text-white hover:text-[#307BC4]">Electrical Medical </a>
        <a href="#" className="text-white hover:text-[#307BC4]">Record</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Antenatal Care</a>
        <a href="#" className="text-white hover:text-[#307BC4]">Seha+</a>
      </div>
      <div className="flex flex-col space-y-2 md:space-y-5  px-5 mb-10">
        <h1 className="opacity-65 mb-2">Legal</h1>
        <a href="#" className="text-white hover:text-[#307BC4]">Privacy and Policy </a>
        <a href="#" className="text-white hover:text-[#307BC4]">Terms & Conditions</a>
      </div>
     </div>
    </footer>
  );
}
