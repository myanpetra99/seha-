import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Head from "next/head";

export default function getStaticProps() {
  const Contacts = [
    {
      title: "Whatsapp ",
      description: "+62 895-3910-08220",
      url: "https://wa.me/62895391008220?text=Halo%20SEHA+",
    },
    {
        title: "Email",
        description: "sehaindonesia@gmail.com",
        url: "mailto:sehaindonesia@gmail.com",
    }
  ];
  return (
    <main>
       <Head>
      <title>Contact | SEHA+ Indonesia</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
    </Head>
         <Navbar darkMode={false} />
      <section className="min-h-[50vh] px-5 md:px-24  mt-7 md:mt-44 mb-11 md:mb:20">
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
          Contact Us
          </h1>
        </div>
        <h1 className="mt-11 font-Poppins text-[#274760] font-medium text-center text-[1.2em] md:text-[2.5vw] lg:text-[1.5em] ">
        Anda dapat menghubungi kami untuk informasi lebih lanjut
        </h1>
          {Contacts.map((contact, index) => (
            <a
              className="rounded-3xl bg-[#307BC4] my-5 p-3 md:p-5 flex justify-between items-center  border-2"
              key={index}
              href={contact.url}
            >
              <div className="flex flex-col space-y-5 justify-between">
                <h3 className="font-Poppins text-white font-medium text-[0.8em] md:text-[1em]">
                  {contact.title}
                </h3>
                <h4 className="font-Poppins text-white text-[0.8em] md:text-[1em] font-thin">
                  {contact.description}
                </h4>
              </div>
              <p className=" text-white right-0 font-semibold font-Poppins whitespace-nowrap text-[0.8em] md:text-[1em]">
                Send Message
              </p>
            </a>
          ))}
      </section>

      <section>
        <Footer />
      </section>
    </main>
  );
}
