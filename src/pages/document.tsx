import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Head from "next/head";

export default function getStaticProps() {
  const Documents = [
    {
      title: "Company Profile (Investor)  ",
      filename: "Company_Profile_Investor.pdf",
      url: "/Company_Profile_Investor.pdf",
    },
    {
      title: "Company Profile (Consumer)  ",
      filename: "Company_Profile_Consumer.pdf",
      url: "/Company_Profile_Consumer.pdf",
    },
    {
      title: "Product Catalogue",
      filename: "Product_Catalogue.pdf",
      url: "/Product_Catalogue.pdf",
    },
  ];
  return (
    <main>
       <Head>
      <title>Documents | SEHA+ Indonesia</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
    </Head>
       <Navbar darkMode={false} />
      <section className="min-h-[50vh] md:px-24 mt-7 md:mt-44">
        <div className="flex justify-center items-center space-x-5">
          <svg
            width="166"
            height="12"
            viewBox="0 0 166 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M155.167 6C155.167 8.94552 157.554 11.3333 160.5 11.3333C163.446 11.3333 165.833 8.94552 165.833 6C165.833 3.05448 163.446 0.666667 160.5 0.666667C157.554 0.666667 155.167 3.05448 155.167 6ZM0.5 7H160.5V5H0.5V7Z"
              fill="#307BC4"
            />
          </svg>
          <h1 className=" font-Poppins font-medium text-[24px] text-[#307BC4]">
            Document
          </h1>
        </div>
        <h1 className="mt-11 font-Poppins text-[#274760] font-medium text-center text-[1.2em] md:text-[2em] lg:text-[2.5em]">
          Selengkapnya mengenai SEHA+
        </h1>
        <div className="grid grid-cols-1  bg-[#F4F7FA] p-6 md:p-11 my-11 rounded-3xl">
          {Documents.map((document, index) => (
            <div
              className="rounded-3xl bg-white my-5 p-3 md:p-5 flex flex-col md:flex-row justify-between md:items-center border-[#307BC4] border-2"
              key={index}
            >
              <div className="flex flex-col space-y-5 ">
                <h3 className="font-Poppins text-center md:text-left text-[#274760] font-medium text-[1.1em] md:text-[1.3em]">
                  {document.title}
                </h3>
                <h4 className="font-Poppins text-center md:text-left text-[#274760] text-[0.7em] md:text-[1em]  font-thin">
                  {document.filename}
                </h4>
              </div>
              <a href={document.url} download={document.filename} className="bg-[#307BC4] hover:bg-[#568fc8] text-white rounded-full font-medium mt-5 md:mt-0 font-Poppins p-3 h-fit text-center text-[0.7em] md:text-[1em] flex justify-center items-center">
                Download
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <Footer />
      </section>
    </main>
  );
}
