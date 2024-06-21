import RadioButtonGroup from "@/components/button";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { CheckIcon, PhoneIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import { DeviceFrameset } from "react-device-frameset";
import "react-device-frameset/styles/marvel-devices.css";
import Head from "next/head";

export default function getStaticProps() {


  const radioButton = [
    {
      name: 'rumah sakit',
      icon: 'RumahSakitIcon',
      iframeSrc:""
    },
    {
      name: 'Klinik',
      icon: 'KlinikIcon', 
      iframeSrc:""
    },
    {
      name: 'Dokter Mandiri',
      icon: 'DokterMandiriIcon',
      iframeSrc:""
    },
    {
      name: 'Bidan Mandiri',
      icon: 'BidanMandiriIcon',
      iframeSrc:""
    }
    

  ]

  return (
    <main>
       <Head>
      <title>Products | SEHA+ Indonesia</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
    </Head>
       <Navbar darkMode={false} />
      <section className=" bg-[url('/hero3.png')] bg-cover md:bg-cover bg-left-top md:bg-center h-fit md:min-h-screen flex flex-col items-center justify-start md:justify-center">
        <div className="p-7 md:p-24 h-fit  lg:p-28 md:px-[5vw]">
          <div className=" grid grid-cols-1 md:grid-cols-2  ">
            <div className="flex flex-col justify-center items-start pr-10">
              <h1 className=" font-medium text-[2em] md:text-[3em] text-[#274760] leading-snug ">
                Optimalkan Layanan Kesehatan Anda dengan SEHA+
              </h1>
              <h2 className="font-thin text-[1em] md:text-[1.5em] text-[#274760] mt-11">
                Dengan aplikasi Seha, Anda dapat mempermudah pelayanan kesehatan
                tanpa kendala.
              </h2>
            </div>
          </div>
          <Image
            className="block md:hidden"
            src={"/loving-nurse-with-bg.png"}
            alt="loving-nurse"
            width={500}
            height={500}
          />
        </div>
      </section>
      <section>
        <div className="flex flex-col justify-center items-center mt-11 px-5">
          <h1 className="mt-10 text-center  text-[1.5em] md:text-[3em] font-Poppins">
            Ragam <span className=" font-bold text-[#307BC4]">Produk</span> yang
            optimal
          </h1>
          <h2 className="mb-16 mt-8  font-thin font-Poppins text-center  text-[#274760] text-[1em] md:text-[1.5em] ">
            Dengan aplikasi Seha, Anda dapat mempermudah pelayanan kesehatan
            tanpa kendala.
          </h2>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 md:auto-cols-auto lg:grid-cols-2 p-5 md:pl-28">
        <div className="flex flex-col md:flex-row justify-center items-center md:items-start  px-5 space-x-5 md:px-16 md:-space-x-14  md:-ml-44">
        <div className="scale-50 md:scale-50  -mb-52 md:-mb-0 md:-mt-56 -mt-56 -ml-6 md:-ml-0">
         <DeviceFrameset device="iPhone X" color="black" >
         <div className="overflow-auto h-[1000px] w-full relative">
         <iframe src="/index.html" width="100%" height="100%" />
          </div>
        </DeviceFrameset>{" "}
         </div>
            <div className="w-full">
              <h1 className="font-Poppins font-medium text-[24px] text-[#274760] mt-9 md:mt-0">
              AntenatalCare
              </h1>
              <h2 className="font-thin text-[1em] text-[#274760] mt-5">
                AntenatalCare, aplikasi inovatif SEHA+, menyediakan perawatan
                kehamilan terintegrasi untuk ibu hamil. Aplikasi ini menawarkan
                pemantauan kesehatan, pengingat medis, dan kiat-kiat kesehatan
                untuk mendukung perjalanan kehamilan yang sehat dan
                menyenangkan. Tingkatkan pengalaman kehamilan Anda dengan
                pengetahuan dan keamanan melalui AntenatalCare, sehingga setiap
                tahap lebih mudah dikelola dan terinformasi.
              </h2>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center md:items-start  px-5 space-x-5 md:px-16 md:-space-x-14  md:-ml-44">
          <div className="scale-50 md:scale-50  -mb-52 md:-mb-0 md:-mt-56 -mt-28 -ml-6 md:-ml-0">
         <DeviceFrameset device="iPhone X" color="black" >
         <div className="overflow-auto h-[1000px] w-full relative">
            <Image src={"/seha+mockup.jpg"} alt="mockup web" width={500} height={500} className="object-cover w-full"/>
          </div>
        </DeviceFrameset>{" "}
         </div>
            <div className="w-full ">
              <h1 className="font-Poppins font-medium text-[24px] text-[#274760]  mt-9 md:mt-0">
              SEHA+
              </h1>
              <h2 className="font-thin text-[16px] text-[#274760] mt-5">
              SEHA+ Diagnose, alat diagnostik bertenaga AI dari SEHA+, mengubah diagnosis penyakit dengan algoritme canggihnya. Alat ini menawarkan wawasan yang tepat dan cepat dengan menganalisis gejala dan data medis, sehingga meningkatkan perawatan pasien. SEHA+ Diagnose mewujudkan inovasi, meningkatkan akurasi dan efisiensi diagnosis bagi para profesional kesehatan.
              </h2>
            </div>
          </div>
        </div>
        <RadioButtonGroup buttons={radioButton} />
      </section>

      <section>
        <div className="flex flex-col md:grid lg:grid-cols-2 justify-center items-center px-5 md:px-24 lg:px-36 mt-40">
          <Image
            src={"/doctor.png"}
            alt="doctor image"
            width={500}
            height={500}
            className="order-last lg:order-1 w-[70vw] md:w-auto"
          />
          <div className="order-1 lg:order-last ml-5">
            <h1 className="font-Poppins font-medium text-[#274760] text-[1.5em] md:text-[2em]">
              Untuk Demo Gratis <br></br>Segera Hubungi Kami
            </h1>
            <h2 className="font-Poppins font-light text-[#274760] text-[1em] md:text-[1.5em] my-11">
              Kami berbagi strategi dan tren terbaru untuk meningkatkan
              perawatan kesehatan Anda, menjaga permintaan tetap tinggi.
            </h2>
            <div className="flex space-x-5 items-center my-5 ">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1 scale-75 md:scale-100">
                <CheckIcon className="h-7 w-7 text-white " />
              </div>

              <p className="font-Poppins font-medium text-[1em] md:-[1.5em]">Adaptif</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1 scale-75 md:scale-100">
                <CheckIcon className="h-7 w-7 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[1em] md:-[1.5em]">Responsif</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1 scale-75 md:scale-100">
                <CheckIcon className="h-7 w-7 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[1em] md:-[1.5em]">Mudah</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1 scale-75 md:scale-100">
                <CheckIcon className="h-7 w-7 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[1em] md:-[1.5em]">Efisien</p>
            </div>
          </div>
        </div>
        <section className="h-[70vh]  bg-[url('/bg-typing.png')] bg-cover bg-center">
          <div className="h-full bg-[#161C2D] bg-opacity-45 z-10 text-white font-Poppins flex flex-col justify-center items-center p-7">
            <h1 className="font-Poppins font-medium text-[1.2em] md:text-[2em] text-center md:text-left">
              Punya Pertanyaan? Kami siap membantu 24 jam
            </h1>
            <h2 className="font-Poppins font-light opacity-65 text-[1em] md:text-[1.5em] my-5 text-center md:text-left">
              With the Seha app, you can make it easier by streamlining health
              services without trouble
            </h2>
            <Link href="/contact" className="btn mt-4 flex justify-items-center items-center bg-gradient-to-r from-[#274760] to-[#307BC4] px-5 py-3 rounded-full w-fit">
              <PhoneIcon className="h-5 w-5" />
              <p className="mx-2">Contact Us</p>
            </Link>
          </div>
        </section>
      </section>
      <section>
        <Footer />
      </section>
    </main>
  );
}
