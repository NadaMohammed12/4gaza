import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { useTranslation } from "react-i18next";
import { useDonation } from "./components/DonationContext.jsx"; // ✅ استدعاء الكونتكست
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// استيراد الصور المحلية
import banner1 from "../assets/slide1.png";
import banner2 from "../assets/slide2.png";
import banner3 from "../assets/slide3.png";
import banner4 from "../assets/slide4.png";
import imgcom1 from "../assets/p.png";
import imgcom2 from "../assets/1.jpeg";
import imgcom3 from "../assets/0.jpeg";
import imgcom4 from "../assets/4.jpeg";
import imgcom5 from "../assets/2.jpeg";

const Home = () => {
  const { t } = useTranslation(); // الترجمة
  const { current } = useDonation(); // ✅ المبلغ من الكونتكست

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
  };

  // بيانات السلايدر
  const images = [
    {
      image: banner1,
      title: t("slide3"),
      description: t("slide3Description"),
    },
    {
      image: banner2,
      title: t("slide2"),
      description: t("slide2Description"),
    },
    {
      image: banner3,
      title: t("slide1"),
      description: t("slide1Description"),
    },
    {
      image: banner4,
      title: t("slide4"),
      description: t("slide4Description"),
    },
  ];

  // بيانات الحملات
  const campaigns = [
    { title: t("title1"), image: imgcom1 },
    { title: t("title2"), image: imgcom2 },
    { title: t("title3"), image: imgcom3 },
    { title: t("title4"), image: imgcom4 },
    { title: t("title5"), image: imgcom5 },
  ];

  return (
    <>
      <div className="pt-20">
        <div className="w-full">
          {/* سلايدر الصور */}
          <div className="relative">
            <Slider {...sliderSettings}>
              {images.map((slide, index) => (
                <div key={index} className="relative h-[70vh]">
                  <img
                    src={slide.image}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
                    <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                      {slide.title}
                    </h2>
                    <p className="text-white text-lg mb-4">{slide.description}</p>
                    <Link
                      href="/donate"
                      className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-full text-lg shadow-md transition"
                    >
                      {t("donate")}
                    </Link>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* عدّاد التبرعات */}
          <div className="bg-white py-10 text-center">
            <h3 className="text-xl text-gray-700 mb-2">{t("amountRaised")}</h3>
            <div className="text-5xl font-bold text-green-600">
              {/* ✅ استخدام current بدل الرقم الثابت */}
              <CountUp end={current} duration={3} separator="," suffix=" $" />
            </div>
          </div>

          {/* قسم لماذا تتبرع */}
          <section className="py-12 px-4 max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-semibold mb-4">{t("whyDonate")}</h2>
            <p className="text-gray-700 leading-relaxed">{t("whyText")}</p>
          </section>

          {/* بطاقات الحملات */}
          <section className="py-12 px-4 max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              {t("CurrentCampaigns")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((camp, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow overflow-hidden flex flex-col"
                >
                  <img
                    src={camp.image}
                    alt={camp.title}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-2">{camp.title}</h3>
                    <Link
                      href="/CurrentCampaigns"
                      className="mt-4 inline-block text-center bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition"
                    >
                      {t("aboutthis")}
                    </Link>
                    <Link
                      href="/donate"
                      className="mt-4 inline-block text-center bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition"
                    >
                      {t("donate")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
