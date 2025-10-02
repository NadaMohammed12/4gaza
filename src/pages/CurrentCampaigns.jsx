import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";   // ضروري عشان Link يشتغل
import imgcom1 from "../assets/p.png";
import imgcom2 from "../assets/1.jpeg";
import imgcom3 from "../assets/0.jpeg";
import imgcom4 from "../assets/4.jpeg";
import imgcom5 from "../assets/2.jpeg";

function CurrentCampaigns() {
  const { t } = useTranslation();

  // بيانات الحملات
  const campaigns = [
    {
      title: t("title1"),
      description: t("description1"),
      image: imgcom1,
    },
    {
      title: t("title2"),
      description: t("description2"),
      image: imgcom2,
    },
    {
      title: t("title3"),
      description: t("description3"),
      image: imgcom3,
    },
    {
      title: t("title4"),
      description: t("description4"),
      image: imgcom4,
    },
    {
      title: t("title5"),
      description: t("description5"),
      image: imgcom5,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pt-20">
      <div className="max-w-6xl mx-auto p-4 space-y-16">
        {campaigns.map((camp, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center gap-6"
          >
            <img
              src={camp.image}
              alt={camp.title}
              className="w-40 h-40 object-cover rounded-full shadow-lg"
            />
            <div className="flex flex-col max-w-xl text-center md:text-left">
              <h3 className="text-2xl font-bold mb-3 text-center">
                {camp.title}
              </h3>
              <p className="text-gray-700 whitespace-pre-line">
                {camp.description}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/donate"
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-6 rounded-full transition text-center"
                >
                  {t("donate")}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CurrentCampaigns;
