import RadioButtonGroup from "@/components/button";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { CheckIcon, PhoneIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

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
       <Navbar darkMode={true} />
      <section className=" bg-[url('/hero3.png')] bg-cover">
        <div className=" md:h-screen  ">
          <div className="grid grid-cols-1 md:grid-cols-2 p-12 md:p-28">
            <div className="">
              <h1 className=" font-medium text-[3em] md:text-[64px] text-[#274760]">
                Optimalkan Layanan Kesehatan Anda dengan SEHA+
              </h1>
              <h2 className="font-thin text-[20px] text-[#274760]">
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
        <div className="flex flex-col justify-center items-center">
          <h1 className="my-10 text-center  text-[40px] font-Poppins">
            Ragam <span className=" font-bold text-[#307BC4]">Produk</span> yang
            optimal
          </h1>
          <h2 className="my-7 md:my-10 font-thin font-Poppins text-center  text-[#274760] text-[20px]">
            Dengan aplikasi Seha, Anda dapat mempermudah pelayanan kesehatan
            tanpa kendala.
          </h2>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 p-5 md:p-16">
          <div className="flex flex-col md:flex-row justify-center items-start px-5 space-x-5 md:px-16 md:space-x-4">
            <iframe className="w-full"
              src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F77qtesMSgCaKlWOvqje61K%2FSEHA-ANC---Mobile-App-(Copy)%3Ftype%3Ddesign%26node-id%3D9-3%26t%3DeHA3j1IT7b0ma29G-1%26scaling%3Dscale-down%26page-id%3D1%253A2%26starting-point-node-id%3D9%253A3%26mode%3Ddesign%26hide-ui%3D1"
            ></iframe>
            <div>
              <h1 className="font-Poppins font-medium text-[24px]">
                AtenatalCare
              </h1>
              <h2 className="font-thin text-[16px] text-[#274760]">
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
          <div className="flex flex-col md:flex-row justify-center items-start  px-5 space-x-5 md:px-16 md:space-x-4">
            <iframe
            className="w-full"
              src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F77qtesMSgCaKlWOvqje61K%2FSEHA-ANC---Mobile-App-(Copy)%3Ftype%3Ddesign%26node-id%3D9-3%26t%3DeHA3j1IT7b0ma29G-1%26scaling%3Dscale-down%26page-id%3D1%253A2%26starting-point-node-id%3D9%253A3%26mode%3Ddesign%26hide-ui%3D1"
            ></iframe>
            <div>
              <h1 className="font-Poppins font-medium text-[24px]">SEHA+</h1>
              <h2 className="font-thin text-[16px] text-[#274760]">
                SEHA+ Diagnose, alat diagnostik bertenaga AI dari SEHA+,
                mengubah diagnosis penyakit dengan algoritme canggihnya. Alat
                ini menawarkan wawasan yang tepat dan cepat dengan menganalisis
                gejala dan data medis, sehingga meningkatkan perawatan pasien.
                SEHA+ Diagnose mewujudkan inovasi, meningkatkan akurasi dan
                efisiensi diagnosis bagi para profesional kesehatan.{" "}
              </h2>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2  md:p-16 my-10">
          <div className="flex justify-center items-center px-16 space-x-4">
            <Image src={"/Macbook.png"} alt="phone" width={400} height={100} />
          </div>
          <div className="flex justify-center items-center px-11 md:px-16 space-y-4">
            <div>
           
              <h1 className="font-Poppins font-medium text-[24px]">
                Electronic Medical Record
              </h1>
              
              <h2 className="font-Poppins font-light text-[16px] text-[#274760]">
                Dengan fitur Rekam Medis Elektronik yang luas, kembangkan
                Layanan EMR Anda. Untuk fitur lebih lanjut hubungi kami
              </h2>
              <div className="block md:hidden">
                  <RadioButtonGroup buttons={radioButton} />
                </div>
                <div className="hidden md:block">
                  <RadioButtonGroup buttons={radioButton} />
              </div>
              
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col md:grid md:grid-cols-2 px-5 md:px-32">
          <Image
            src={"/doctor.png"}
            alt="doctor image"
            width={500}
            height={500}
            className="order-last md:order-1"
          />
          <div>
            <h1 className="font-Poppins font-medium text-[#274760] text-[2em] md:text-[36px]">
              Untuk Demo Gratis <br></br>Segera Hubungi Kami
            </h1>
            <h2 className="font-Poppins font-light text-[#274760] text-[20px] my-11">
              Kami berbagi strategi dan tren terbaru untuk meningkatkan
              perawatan kesehatan Anda, menjaga permintaan tetap tinggi.
            </h2>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1">
                <CheckIcon className="h-8 w-8 text-white " />
              </div>

              <p className="font-Poppins font-medium text-[20px]">Adaptif</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1">
                <CheckIcon className="h-8 w-8 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[20px]">Responsif</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1">
                <CheckIcon className="h-8 w-8 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[20px]">Mudah</p>
            </div>
            <div className="flex space-x-5 items-center my-5">
              <div className="h-15 p-15 bg-[#307BC4] rounded-full p-1">
                <CheckIcon className="h-8 w-8 text-white " />
              </div>
              <p className="font-Poppins font-medium text-[20px]">Efisien</p>
            </div>
          </div>
        </div>
        <section className="h-[70vh]  bg-[url('/bg-typing.png')] bg-cover bg-center">
          <div className="h-full bg-[#161C2D] bg-opacity-45 z-10 text-white font-Poppins flex flex-col justify-center items-center p-7">
            <h1 className="font-Poppins font-medium text-[2em] md:text-[36px]">
              Punya Pertanyaan? Kami siap membantu 24 jam
            </h1>
            <h2 className="font-Poppins font-light opacity-65">
              With the Seha app, you can make it easier by streamlining health
              services without trouble
            </h2>
            <button className="btn mt-4 flex justify-items-center items-center bg-gradient-to-r from-[#274760] to-[#307BC4] px-5 py-3 rounded-full">
              <PhoneIcon className="h-5 w-5" />
              <p className="mx-2">Contact Us</p>
            </button>
          </div>
        </section>
      </section>
      <section>
        <Footer />
      </section>
    </main>
  );
}
