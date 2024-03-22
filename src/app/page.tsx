import Card from "@/components/card";
import Cardrousel from "@/components/cardrousel";
import CarouselComponent from "@/components/carousel";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Review from "@/components/review";
import Stepper from "@/components/stepper";
import { PhoneIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

export default function getStaticProps() {
  const steps = [
    {
      label: "Prospek Kesehatan Indonesia",
      content:
        "Indonesia, sebuah negara kepulauan yang luas dengan populasi yang beragam, menghadapi tantangan unik dalam menyediakan akses layanan kesehatan yang merata dan berkualitas. Dari kota-kota besar hingga ke pelosok desa, disparitas akses menjadi hal yang umum. Dengan infrastruktur yang terbatas dan distribusi sumber daya kesehatan yang tidak merata, banyak warga yang kesulitan mendapatkan layanan kesehatan dasar yang mereka butuhkan.",
      img: "/stepimage-1.png",
    },
    {
      label: "Layanan Kesehatan Indonesia",
      content:
        "Keterbatasan akses ke fasilitas kesehatan yang berkualitas, waktu tunggu yang panjang, dan kurangnya transparansi dalam administrasi layanan kesehatan merupakan sebagian dari tantangan yang dihadapi. Ditambah lagi, kesenjangan informasi antara pasien dan penyedia layanan kesehatan seringkali menambah kompleksitas dalam proses pengobatan dan perawatan. Masalah ini diperparah dengan prevalensi tinggi penyakit kronis dan kebutuhan mendesak untuk pemantauan kesehatan preventif yang lebih baik.",
      img: "/stepimage-2.png",
    },
    {
      label: "Arah Menuju Inovasi",
      content:
        "Dalam menghadapi tantangan ini, kami melihat sebuah celah yang signifikan antara kebutuhan masyarakat dan layanan yang tersedia. Terdapat kebutuhan mendesak untuk inovasi yang dapat memperbaiki efisiensi administratif dan kualitas layanan kesehatan. Khususnya, penggunaan teknologi informasi dalam layanan kesehatan masih jauh dari optimal. Kami percaya bahwa teknologi, khususnya kecerdasan buatan, dapat menjadi kunci untuk mengatasi banyak tantangan ini, membuat layanan kesehatan lebih aksesibel, efisien, dan personal.",
      img: "/stepimage-3.png",
    },
    {
      label: "Teknologi Sebagai Solusi",
      content:
        "Visi kami adalah untuk merevolusi layanan kesehatan dengan mengintegrasikan teknologi AI yang inovatif, membantu mempercepat proses administrasi dan meningkatkan akurasi diagnosis. Produk kami, termasuk SEHA+, CIPTO, dan SEHA ANC, dirancang untuk menjawab kebutuhan spesifik dalam layanan kesehatan, dari administrasi hingga pemantauan kesehatan ibu hamil, dengan tujuan utama untuk menurunkan angka kematian dan meningkatkan kualitas hidup.",
      img: "/stepimage-4.png",
    },
    {
      label: "Tentang Layanan SEHA+",
      content:
        "Dengan komitmen kuat pada inovasi dan kualitas, SEHA+ berdiri di garis depan revolusi kesehatan elektronik. Kami berupaya keras untuk memberdayakan individu dan komunitas dengan alat-alat yang mereka butuhkan untuk mengelola kesehatan mereka dengan lebih baik. Dari pembuatan rekam medis elektronik yang mudah diakses hingga pengembangan aplikasi pemantauan kesehatan yang intuitif, kami berdedikasi untuk membawa perubahan positif dalam layanan kesehatan di Indonesia dan di luar.",
      img: "/stepimage-5.png",
    },
  ];

  const cards = [
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12.9033 15.9958C13.897 15.4199 14.7654 14.6511 15.4576 13.7347C15.2336 13.3888 15.075 13.0047 14.9896 12.6015L14.9571 12.4507C14.8628 12.0204 14.6426 11.6279 14.3245 11.3232C14.0064 11.0185 13.6047 10.8154 13.1708 10.7398C9.61877 10.1227 9.61877 5.0244 13.1708 4.40554C13.59 4.33272 13.9795 4.14076 14.2926 3.85259C14.6057 3.56441 14.8292 3.19219 14.9365 2.7804C14.1012 1.87022 13.0791 1.15135 11.9401 0.673021C10.8012 0.194691 9.57225 -0.0317907 8.33759 0.00908947C7.10292 0.0499696 5.89169 0.357246 4.78685 0.909869C3.68201 1.46249 2.70967 2.2474 1.93646 3.21083C1.16324 4.17426 0.607406 5.29344 0.307038 6.49171C0.00666884 7.68997 -0.031139 8.93901 0.196204 10.1532C0.423547 11.3675 0.910669 12.5182 1.6242 13.5267C2.33773 14.5351 3.26081 15.3774 4.3302 15.9958V17.9998C4.3302 18.4545 4.51081 18.8905 4.8323 19.212C5.15379 19.5335 5.58983 19.7141 6.04449 19.7141H11.1873C11.642 19.7141 12.078 19.5335 12.3995 19.212C12.721 18.8905 12.9016 18.4545 12.9016 17.9998L12.9033 15.9958ZM4.33191 22.7141C4.33191 22.3731 4.46737 22.0461 4.70849 21.805C4.94961 21.5639 5.27664 21.4284 5.61763 21.4284H11.6176C11.9586 21.4284 12.2856 21.5639 12.5268 21.805C12.7679 22.0461 12.9033 22.3731 12.9033 22.7141C12.9033 23.0551 12.7679 23.3821 12.5268 23.6232C12.2856 23.8644 11.9586 23.9998 11.6176 23.9998H5.61763C5.27664 23.9998 4.94961 23.8644 4.70849 23.6232C4.46737 23.3821 4.33191 23.0551 4.33191 22.7141ZM16.8119 2.94325C17.1256 1.51011 19.1656 1.50154 19.4913 2.93125L19.5068 2.99983L19.5376 3.13354C19.7216 3.9171 20.1319 4.62929 20.7174 5.18156C21.3029 5.73384 22.0378 6.10185 22.8308 6.23982C24.3256 6.5004 24.3256 8.64668 22.8308 8.90725C22.0333 9.04605 21.2946 9.41738 20.7075 9.97461C20.1204 10.5318 19.711 11.2501 19.5308 12.0393L19.4913 12.2141C19.1656 13.6455 17.1239 13.637 16.8085 12.2021L16.7759 12.053C16.6031 11.2612 16.1984 10.5388 15.6134 9.97798C15.0284 9.41712 14.2897 9.04318 13.4913 8.90382C11.9982 8.64497 11.9982 6.50211 13.4913 6.24154C14.2869 6.10319 15.0235 5.7319 15.6079 5.17466C16.1923 4.61743 16.5982 3.89932 16.7742 3.11125L16.7999 2.99983L16.8119 2.94325Z" fill="#307BC4"/>
      </svg>`,
      title: "Melakukan Inovasi Teknologi",
      description:
        "Memberikan akses mudah dan cepat bagi layanan kesehatan yang berkualitas di seluruh Indonesia.",
    },
    {
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.1301 2.15511C17.5337 1.64467 16.8255 1.28181 16.0629 1.09592C15.3002 0.910032 14.5045 0.906328 13.7401 1.08511C12.2034 1.42158 10.8604 2.34809 10.0001 3.66511C9.14456 2.35236 7.80942 1.42637 6.2801 1.08511C5.51917 0.902335 4.72635 0.897475 3.96324 1.07091C3.20013 1.24434 2.48728 1.5914 1.8801 2.08511C0.3001 3.46511 -0.5699 6.52511 0.4201 9.62511C0.5321 9.96711 0.6661 10.3011 0.8201 10.6251C0.8601 10.7001 0.8971 10.7771 0.9301 10.8551C3.5001 16.0951 9.4401 18.8551 9.7001 18.9851C9.79635 19.0329 9.90266 19.0569 10.0101 19.0551C10.1174 19.0558 10.2235 19.0318 10.3201 18.9851C10.5701 18.8751 16.5701 16.1351 19.1201 10.8351L19.2001 10.6651C19.3581 10.3251 19.4951 9.97411 19.6101 9.61511C20.5501 6.61511 19.6901 3.55511 18.1301 2.15511ZM17.8201 10.0851C17.6801 10.3991 17.5201 10.7031 17.3401 10.9951H14.0301C13.8654 10.9943 13.7034 10.9527 13.5586 10.8742C13.4139 10.7957 13.2907 10.6827 13.2001 10.5451L12.1501 8.98511L9.9201 13.4451C9.84966 13.5863 9.7468 13.7089 9.61992 13.8027C9.49305 13.8966 9.34576 13.9591 9.1901 13.9851H9.0301C8.89779 13.9846 8.76691 13.9578 8.64503 13.9063C8.52316 13.8548 8.41271 13.7796 8.3201 13.6851L5.6101 10.9851H2.7001C2.51595 10.6608 2.34905 10.327 2.2001 9.98511C2.04547 9.66309 1.91835 9.32856 1.8201 8.98511H6.0301C6.16171 8.9843 6.29219 9.0095 6.41404 9.05926C6.53588 9.10903 6.64669 9.18239 6.7401 9.27511L8.7401 11.2751L11.1201 6.51511C11.1992 6.35752 11.3186 6.22364 11.4661 6.12705C11.6136 6.03046 11.784 5.97459 11.9601 5.96511C12.1339 5.95461 12.3075 5.98969 12.4636 6.06686C12.6197 6.14403 12.7529 6.26063 12.8501 6.40511L14.5501 8.96511H18.2501C18.1412 9.35077 17.9973 9.72567 17.8201 10.0851Z" fill="#307BC4"/>
      </svg>`,
      title: "Menyediakan solusi teknologi",
      description:
        "Solusi teknologi di bidang Kesehatan yang dapat meningkatkan efisiensi dan kualitas layanan Kesehatan.",
    },
    {
      icon: `<svg width="19" height="24" viewBox="0 0 19 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M5.10785 3.96857C5.10785 2.91604 5.52596 1.90662 6.27021 1.16237C7.01447 0.418116 8.02389 0 9.07642 0C10.1289 0 11.1384 0.418116 11.8826 1.16237C12.6269 1.90662 13.045 2.91604 13.045 3.96857C13.045 5.0211 12.6269 6.03052 11.8826 6.77478C11.1384 7.51903 10.1289 7.93714 9.07642 7.93714C8.02389 7.93714 7.01447 7.51903 6.27021 6.77478C5.52596 6.03052 5.10785 5.0211 5.10785 3.96857ZM1.26956 10.4691C2.07741 9.70224 3.14881 9.27469 4.2627 9.27469C5.3766 9.27469 6.448 9.70224 7.25585 10.4691L7.27299 10.4863L9.07642 12.2897L10.8816 10.4863L10.8987 10.4691C11.7064 9.70325 12.7771 9.27631 13.8901 9.27631C15.0032 9.27631 16.0739 9.70325 16.8816 10.4691C17.2827 10.8496 17.6023 11.3077 17.8209 11.8156C18.0394 12.3235 18.1524 12.8706 18.1529 13.4235C18.1534 13.9764 18.0414 14.5236 17.8237 15.0319C17.606 15.5401 17.2872 15.9988 16.8867 16.38L9.67299 23.3914C9.513 23.5469 9.29868 23.6339 9.07556 23.6339C8.85244 23.6339 8.63812 23.5469 8.47813 23.3914L1.26613 16.38C0.86577 15.999 0.547073 15.5405 0.329414 15.0324C0.111755 14.5244 -0.000320001 13.9774 6.86258e-07 13.4247C0.000321374 12.872 0.113031 12.3251 0.33128 11.8173C0.549528 11.3095 0.868756 10.8497 1.26956 10.4691Z" fill="#307BC4"/>
      </svg>`,
      title: "Bermitra dengan penyedia layanan kesehatan",
      description:
        "SEHA+ bermitra dengan penyedia layanan kesehatan lokal untuk meningkatkan kapasitas mereka dalam mengadopsi dan menggunakan teknologi kesehatan.",
    },
    {
      icon: `<svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.5 13.5H9.5V11H12V8H9.5V5.5H6.5V8H4V11H6.5V13.5ZM8 20C5.68333 19.4167 3.77067 18.0873 2.262 16.012C0.753334 13.9367 -0.000666225 11.6327 4.41696e-07 9.1V3L8 0L16 3V9.1C16 11.6333 15.246 13.9377 13.738 16.013C12.23 18.0883 10.3173 19.4173 8 20Z" fill="#307BC4"/>
      </svg>`,
      title: "Memberikan edukasi dan pelatihan",
      description:
        "Memberikan edukasi dan pelatihan kepada penyedia layanan kesehatan tentang manfaat dan penggunaan teknologi dalam menjaga kesehatan dan mencegah penyakit.",
    },
    {
      icon: `<svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 2H6L5 0H9L8 2ZM9 6V4H10V3H4V4H5V6C2.24 6 0 8.24 0 11V20H14V11C14 8.24 11.76 6 9 6ZM11 15H8V18H6V15H3V13H6V10H8V13H11V15Z" fill="#307BC4"/>
      </svg>`,
      title: "Berkomitmen untuk terus melakukan penelitian dan pengembangan",
      description:
        "Berkomitmen untuk terus melakukan penelitian dan pengembangan untuk memperbarui dan meningkatkan solusi teknologi yang ditawarkan, sesuai dengan kebutuhan dan perkembangan di bidang kesehatan.",
    },
  ];
  
  const reviews = [
    {
      review:
        "SEHA+ has been a game changer for our clinic. It has helped us streamline our operations and provide better care to our patients.",
      name: "Dr. John Doe",
      occupation: "General Practitioner",
    },
    {
      review:
        "I have been using SEHA+ for a few months now and it has made managing my health so much easier. I can access my records and communicate with my doctor from anywhere.",
      name: "Jane Doe",
      occupation: "SEHA+ User",
    },
    {
      review:
        "The team at SEHA+ has been incredibly helpful in getting us set up with the system. It has made a huge difference in how we manage our patients and their records.",
      name: "Dr. Sarah Smith",
      occupation: "Pediatrician",
    },
    {
      review:
        "I have been using SEHA+ for a few months now and it has made managing my health so much easier. I can access my records and communicate with my doctor from anywhere.",
      name: "Jane Doe",
      occupation: "SEHA+ User",
    }
  ];

  return (
    <main>
       <Navbar darkMode={true} />
      <section className="bg-[url('/hero.jpeg')] bg-cover bg-center md:bg-cover">
        <div className=" bg-gradient-to-r from-[#3D5B73]  to-transparent z-10 text-white font-Poppins">
          <div className="h-fit min-h-[90vh] grid md:grid-cols-2 p-7 md:p-14">
            <div className="md:mt-16">
              <h1 className=" font-bold text-[3em] mt-10">
                SEHA <span className="text-red-500  lg:break-before-auto">+</span>
                <br></br> Now Simplified <br className="hidden lg:block"></br>  for <span className="text-[1.5em]">Everyone</span>{" "}
              </h1>
              <h2 className="opacity-65 font-Poppins text-[1em] md:text-[1.2em] mt-5">
                SEHA+ adalah cara baru untuk mendapatkan rekam medis yang
                efisien. Kami menawarkan alat serupa dengan yang disediakan oleh
                klinik dan rumah sakit untuk uji coba gratis dan harga
                didasarkan pada kesepakatan dan bukan jaringan rencana kesehatan
                yang membatasi.
              </h2>
              <button className="btn mt-16 md:mt-24 flex justify-items-center items-center bg-gradient-to-r from-[#274760] to-[#307BC4] px-5 py-3 rounded-full">
                <PhoneIcon className="h-5 w-5" />
                <p className="mx-2">Contact Us</p>
              </button>
            </div>
          </div>
        </div>
      </section>
     <CarouselComponent />
      <section className="flex flex-col justify-center items-center font-Poppins mt-11">
        <h2 className="text-[#274760] text-[3em]  font-medium">
          Perjalanan Kami
        </h2>
        <h3 className="text-[#274760] text-[1.5em] text-center  font-light my-9">
          Kami memulai dengan langkah awal menuju inovasi terbaru
        </h3>
      </section>
      <section className="p-11 md:p-24">
        <Stepper steps={steps} />
      </section>
      <section>
        <div className="flex flex-col justify-center items-center">
          <h1 className="my-10 text-[1.5em] text-center md:text-[2.5em] font-Poppins text-[#274760]">
            <span className=" font-bold text-[#307BC4] ">Fokus</span> SEHA+ dalam
            Layanan Kesehatan{" "}
          </h1>
          <svg width="360" height="16" viewBox="0 0 360 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.5 6.5C0.671573 6.5 0 7.17157 0 8C0 8.82843 0.671573 9.5 1.5 9.5V6.5ZM343.5 8C343.5 12.4183 347.082 16 351.5 16C355.918 16 359.5 12.4183 359.5 8C359.5 3.58172 355.918 0 351.5 0C347.082 0 343.5 3.58172 343.5 8ZM1.5 9.5H351.5V6.5H1.5V9.5Z" fill="#CFDEED"/>
</svg>

          <h2 className="my-10 font-Poppins text-center font-medium text-[#307BC4]  text-[1.3em] px-8 md:px-24  md:text-[3em] md:my-24">
            “ Menjadi Pilar Utama dalam Pengembangan Ekosistem <br></br> Layanan
            Kesehatan Berbasis Teknologi di Indonesia “
          </h2>
        </div>
      </section>
      <section className="bg-[url('/hero2.png')] bg-cover">
        <div className="bg-[#3D5B73] bg-opacity-85 ">
          <div className="flex-col flex justify-center items-center p-10 md:p-20">
          <h1 className="my-5 md:my-10   text-[40px] font-Poppins text-white">
            Kenapa Memilih Seha+{" "}
          </h1>
          <h1 className="my-5 md:my-10  text-[1.6em] font-Poppins text-white">
            Alasan kuat mengapa kami percaya SEHA+ harus menjadi <span className="font-bold">Pilihan Utama</span>
             &nbsp;Anda untuk layanan kesehatan Anda
          </h1>
          <div className="hidden  md:grid grid-cols-1 md:grid-cols-3 ">
            {cards.map((card, index) => {
              return (
                <Card
                  key={index}
                  title={card.title}
                  description={card.description}
                  img={card.icon}
                />
              );
            })}
          </div>
          </div>
          <div className="block md:hidden">
            <Cardrousel cards={cards} />
          </div>
        </div>

      </section>
      <section>
        <div className=" flex justify-center flex-col items-center md:mt-11 mt-32 ">
          <h1 className="my-10 text-[2em]  md:text-[2.5em] font-Poppins  text-[#274760] font-medium">
            Komitmen Kami
          </h1>
          <h1 className=" text-[1.5em] font-Poppins font-light text-[#274760] text-center">
            Kami berdedikasi untuk menyediakan layanan kesehatan yang
            komprehensif dan andal bagi individu
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-20  place-items-center ">
          <div className="h-auto relative text-center justify-center">
            <Image
              src={"/image1.jpg"}
              alt="stressout image"
              height={350}
              width={350}
              className="rounded-xl  z-1 block  ml-44   md:ml-64 w-48 md:w-96   object-cover"
            />
            <Image
              src={"/image2.jpeg"}
              alt="trash image"
              height={300}
              width={300}
              className="rounded-xl z-3 block -mt-52  md:-mt-80  md:ml-14 w-48 md:w-96"
            />
            <Image
              src={"/image3.png"}
              alt="mother image"
              height={500}
              width={500}
              className="rounded-xl z-2 block -mt-32 ml-24  md:-mt-80  md:ml-48 self-start w-72 md:w-[32rem]"
            />
          </div>
          <div className="flex justify-center items-center px-12 md:px-24">
            <h2 className="font-Poppins text-[#274760] italic text-[1em] mt-10 md:p-24 md:mt-0 md:text-[24px] leading-loose">
              “The information that they contain is often remarkably incomplete
              and inaccurate. Electronic records are very clunky to use, and
              most—an average of 80 percent—of each note is simply copied and
              pasted from a previous note.”
            </h2>
          </div>
        </div>
        <div className="md:grid flex flex-col md:grid-cols-2 p-5 md:p-10 mt-20  place-items-center">
          <div className="flex justify-center items-center px-11 order-last md:order-1">
            <h2 className="font-Poppins text-[#274760] italic text-[1.5em] leading-loose md:p-24">
              “Software companies use file formats that do not work on
              competitors’ software”
            </h2>
          </div>
          <div className="h-auto grid grid-cols-2 order-1 md:order-2">
            <Image
              src={"/image4.png"}
              alt="cheer image"
              height={350}
              width={350}
              className="rounded-xl  z-1  mb-5  w-44 md:w-96"
            />
            <Image
              src={"/image5.png"}
              alt="cheer image"
              height={350}
              width={350}
              className="rounded-xl  z-1  mt-5 ml-5 w-44 md:w-96"
            />
            <Image
              src={"/image6.png"}
              alt="cheer image"
              height={350}
              width={350}
              className="rounded-xl  z-1 mb-5 w-44 md:w-96"
            />
            <Image
              src={"/image7.png"}
              alt="cheer image"
              height={350}
              width={350}
              className="rounded-xl  z-1   object-cover h-44 md:h-64 mt-5 ml-5 w-44 md:w-96"
            />
          </div>
        </div>
      </section>
      <section>
        <div className="flex justify-center mt-32">
          <h1 className="font-Poppins text-[2em] text-center md:text-[40px]">
            Apa <span className="text-[#307BC4] font-bold">pendapat</span>{" "}
            orang-orang tentang SEHA+
          </h1>
        </div>
          <Review reviews={reviews} />
      </section>
      <section>
        <Footer/>
      </section>
    </main>
  );
}
