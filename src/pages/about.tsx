import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Image from "next/image";
import Head from "next/head";

export default function getStaticProps() {
  const Members = [
    {
      name: "dr. Purwoko, Sp. An, KAKV, KAO",
      role: "Komisaris",
      image: "/dokter_purwoko.jpeg",
    },
    {
      name: "Gunawan Wibisono, S. Ked",
      role: "CEO",
      image: "/gunawan_wibisono.jpeg",
    },
    {
      name: "Muhammad Fadhil Abdul B, S. T",
      role: "COO",
      image: "/muhammad_fadhil.jpeg",
    },
  ];
  return (
    <main>
      <Head>
      <title>About | SEHA+ Indonesia</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
    </Head>

 <Navbar darkMode={false} />
      <section className=" px-10 md:px-24  mt-7 md:mt-44">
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
          <h1 className=" font-Poppins font-medium whitespace-nowrap text-[24px] text-[#307BC4]">
            About Us
          </h1>
        </div>
        <h1 className="mt-11 font-Poppins text-[#274760] font-semibold text-center text-[1.4em] md:text-[2.2em] mb-11">
          We are here to help the patient to get their accuracy of diagnoses
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-11 lg:gap-24 gap-0 md:my-24 space-x-0 md:space-x-5 justify-center">
          <Image src={"/3doctors.avif"} alt="phone" className="w-full md:w-[40vw] lg:w-[40em] scale-75 md:scale-100" width={500} height={350} />
          <div>
            <h2 className="font-Poppins  text-[#274760] text-[1.2em] md:text-[1.5em] lg:text-[1.7em] mt-5 md:mt-0 tracking-tighter">
              Mengembangkan diagnosis yang akurat melalui prinsip kepedulian:
              Mencapai Keselarasan di Era Peningkatan Teknologi
            </h2>
            <h3 className="mt-5 md:mt-11 font-Poppins font-light text-[#274760] text-[0.9em] md:text-[1.8vw] lg:text-[1.2em]">
              “The rise of machines has to be accompanied by heightened
              humaneness—with more time together, compassion, and tenderness—to
              make the “care” in healthcare real. To restore and promote care”
            </h3>
          </div>
        </div>
      </section>
      <section className="bg-[#F4F7FA] p-11 md:px-11 lg:px-24 mt-7 md:mt-[1vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 md:my-24 md:gap-11 lg:gap-24 gap-0 justify-center">
          <div className="order-2 md:order-1 flex flex-col justify-start items-center  ">
            <h2 className="order-1 font-Poppins text-[#274760] text-[1.2em] md:text-[2.5vw] lg:text-[1.5em]  mt-7 md:mt-0 tracking-tighter">
              Mempercepat Pencarian Informasi untuk Meningkatkan Perhatian
              Kesehatan Pasien: Menuju Interaksi Dokter-Pasien yang Lebih Baik
            </h2>
            <h3 className="order-3 font-Poppins text-[#274768] text-[0.9em] md:text-[1.8vw] lg:text-[1.1em] font-thin md:mt-11 mt-5">
              We combine Expertise to shape the future of digital healthcare.
              Our platform offers instant access to quality healthcare, expert
              consultations, and innovative health solutions. We are committed
              to innovations that enable more efficient and affordable care,
              remove barriers to access, and strengthen the health of the global
              community.
            </h3>
          </div>
          <div className=" grid grid-cols-2 order-1 md:order-2 scale-75 -ml-7 ">
            <Image
              src={"/doctor-1.avif"}
              alt="2 doctor"
              height={350}
              width={350}
              className="rounded-xl relative  mb-5  w-full h-full object-cover self-end"
            />
            <Image
              src={"/doctor-2.avif"}
              alt="5 doctor"
              height={350}
              width={350}
              className="rounded-xl  relative  mb-5 w-full h-full ml-5  object-cover"
            />
            <Image
              src={"/doctor-3.avif"}
              alt="Research doctor"
              height={350}
              width={350}
              className="rounded-xl relative  w-full h-full object-cover  mb-5 m"
            />
            <Image
              src={"/doctor-4.avif"}
              alt="planning"
              height={500}
              width={500}
              className="rounded-xl    object-cover pl-0 w-full h-full ml-5  mt-5 "
            />
          </div>
        </div>
      </section>
      <section>
        <div className="flex flex-col justify-center items-center p-5">
          <h1 className="my-10  text-[1.2em] md:text-[1.5em] lg:text-[2em] font-Poppins">Tim Kami</h1>
          <h2 className=" font-thin font-Poppins text-center  text-[#274760] text-[0.9em] md:text-[1em] lg:text-[1.5em]">
            Tim kami yang terdiri orang-orang yang sangat terampil yang
            berdedikasi untuk memberikan  <br className="hidden md:block"></br> layanan kesehatan yang luar
            biasa kepada pasien
          </h2>
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-3 md:px-24 md:mb-24 `}>
          {Members.map((member, index) => (
            <div className="flex flex-col justify-center items-center space-y-0 md:space-y-5 mt-5 md:mt-11  self-center" key={index}>
              <Image
              unoptimized
                src={member.image}
                alt="team-member"
                width={100}
                height={350}
                className="rounded-xl object-cover h-55 md:h-60 lg:h-96  w-44 lg:w-72  mb-5"
              />
              <h3 className="font-Poppins font-medium text-[0.7em] md:text-[1.5vw] lg:text-[1.4vw] whitespace-nowrap text-ellipsis">
                {member.name}
              </h3>
              <div className="">
              <h4 className="font-Poppins font-thin text-[0.7em] md:text-[1.5vw] lg:text-[1.5vw]   whitespace-nowrap text-ellipsis">
                {member.role}
              </h4>
                </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-11">
        <Footer />
      </section>
    </main>
  );
}
