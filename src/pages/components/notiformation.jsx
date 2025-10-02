import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const donors = [
  {full_name: "أحمد يوسف", country: "السعودية" ,amount: 50.0},
  {full_name: "John Smith", country: "USA" ,amount: 20.00 },
 {full_name: "Maria Rossi", country: "Italy" , amount: 20.00},
 {full_name: "محمد علي", country: "Egypt",amount: 30.00},
{full_name: "Sarah Johnson", country: "UK",amount: 90.00 },
{full_name: "يوسف حسن", country: "Jordan",amount: 45.0},
{full_name: "Ali Khan", country: "Pakistan",amount: 60.00},
{full_name: "Emily Brown", country: "Canada",amount: 50.00 },
{full_name: "خالد محمود", country: "Palestine",amount: 25.0},
{full_name: "Laura Müller", country: "Germany",amount: 10.00 },
{full_name: "ليلى أحمد", country: "Sudan",amount: 40.00},
{full_name: "Carlos Garcia", country: "Spain",amount: 95.00},
{full_name: "سامي إبراهي", country: "Kuwait",amount: 70.0},
{full_name: "Olivia Davis", country: "Australia",amount: 30.00},
{full_name: "هند محمد", country: "Saudi Arabia",amount: 55.00},
{full_name: "David Lee", country: "Singapore",amount: 60.00},
{full_name: "مازن خالد,", country: "Qatar",amount: 35.0},
{full_name: "Sophie Martin", country: "France",amount: 140.00 },
{full_name: "علياء سمير", country: "UAE",amount: 65.00},
{full_name: "James Wilson", country: "USA" ,amount: 15.00 },
{full_name: "زينب حسين", country: "Iraq",amount: 50.0},
{full_name: "Hiroshi Tanaka", country: "Japan",amount: 70.00 },
{full_name: "منى عبدالله", country: "Bahrain",amount: 60.00,},
{full_name: "Omar Farouk", country: "Egypt",amount: 45.00},
{full_name: "Isabella Conti", country: "UK",amount: 20.0},
{full_name: "مروان عبد الله", country: "Jordan",amount: 70.00},
{full_name: "Sophia Taylor", country: "UK",amount: 15.00 },
{full_name: "عادل عمر", country: "Palestine",amount: 25.0},
{full_name: "Lucas Meyer", country: "Germany",amount: 95.00},
{full_name: "نسرين محمد", country: "Morocco",amount: 80.00},
{full_name: "Andreas Schmidt", country: "Germany",amount: 25.00 },
{full_name: "رنا حسين", country: "Lebanon",amount: 55.00},
{full_name: "Victor Hugo", country: "France",amount: 40.0},
{full_name: "ياسين خالد", country: "Algeria",amount: 35.0},
{full_name: "Emma Johnson", country: "USA" ,amount: 15.00 },
{full_name: "هالة إبراهيم", country: "Egypt",amount: 60.00},
{full_name: "Pedro Alvarez", country: "Spain",amount: 90.00},
{full_name: "حسين مصطفى", country: "Kuwait",amount: 75.0},
{full_name: "Anna Nowak", country: "Poland",amount: 15.00 },
{full_name: "ليان يوسف", country: "Qatar",amount: 50.00},
{full_name: "Ethan Brown", country: "Canada",amount: 30.00},
{full_name: "آدم محمود", country: "Saudi Arabia",amount: 40.0},
{full_name: "Charlotte Green", country: "Australia",amount: 10.00},
{full_name: "يوسف عادل", country: "Egypt",amount: 55.00},
{full_name: "Noah Anderson", country: "USA" ,amount: 80.00},
{full_name: "سلمى خالد", country: "Palestine",amount: 25.0},
{full_name: "Jakob Lund", country: "Denmark",amount: 10.00 },
{full_name: "مريم عيسى", country: "Jordan",amount: 65.00},
{full_name: "William Scott", country: "UK",amount: 10.00 },
{full_name: "خديجة عبد الرحمن", country: "Morocco",amount: 70.00},
{full_name: "Benjamin Clark", country: "USA" ,amount: 20.00},
{full_name: "طارق حسن", country: "Egypt",amount: 50.0},
{full_name: "Hannah White", country: "Canada",amount: 10.00 },
{full_name: "أيمن خالد", country: "Palestine",amount: 30.00},
{full_name: "Mia Lopez", country: "Mexico",amount: 10.00},
{full_name: "عبدالله ناصر", country: "Saudi Arabia",amount: 45.0},
{full_name: "Oliver Hall", country: "UK",amount: 15.00},
{full_name: "منى صادق", country: "Lebanon",amount: 65.00},
{full_name: "Lucas Wagner", country: "Germany",amount: 15.00},
{full_name: "أسماء جمال", country: "Egypt",amount: 35.0},
{full_name: "Daniel Kim", country: "South Korea",amount: 15.00},
{full_name: "رحاب مصطفى", country: "Jordan",amount: 55.00},
{full_name: "Thomas Dupont", country: "France",amount: 10.00},
{full_name: "سمير عبد الله", country: "Tunisia",amount: 40.0},
{full_name: "Sophia Martinez", country: "USA" ,amount: 15.00},
{full_name: "إبراهيم ياسر", country: "Egypt",amount: 70.00},
{full_name: "Amelia Brown", country: "UK",amount: 15.00},
{full_name: "ليلى خالد", country: "Palestine",amount: 25.0},
{full_name: "Noah Walker", country: "Canada",amount: 15.00 },
{full_name: "جميلة حسن", country: "Morocco",amount: 60.00},
{full_name: "Jack Miller", country: "Australia",amount: 90.00},
{full_name: "حازم محمود", country: "Egypt",amount: 50.0},
{full_name: "Ella Hughes", country: "Ireland",amount: 75.00},
{full_name: "محمود صلاح", country: "Egypt",amount: 45.00},
{full_name: "Grace Carter", country: "USA" ,amount: 60.00},
{full_name: "خولة عبد العزيز", country: "Saudi Arabia",amount: 55.0},
{full_name: "Liam Harris", country: "UK",amount: 180.00 },
{full_name: "آية مصطفى", country: "Palestine",amount: 30.00},
{full_name: "Mason Lewis", country: "Canada",amount: 70.00},
{full_name: "نورهان عادل", country: "Egypt",amount: 40.0},
{full_name: "Lucas White", country: "Australia",amount: 90.00},
{full_name: "أحلام يوسف", country: "Morocco",amount: 65.00},
{full_name: "Henry Adams", country: "USA" ,amount: 10.00},
{full_name: "رامي فؤاد", country: "Lebanon",amount: 55.0},
{full_name: "Chloe Baker", country: "UK",amount: 85.00 },
{full_name: "سهى ناصر", country: "Jordan",amount: 35.00},
{full_name: "Ethan Robinson", country: "Canada",amount: 15.00},
{full_name: "منى يحيى", country: "Egypt",amount: 50.0},
{full_name: "Logan Mitchell", country: "USA" ,amount: 75.00 },
{full_name: "جواد أحمد", country: "Palestine",amount: 25.00},
{full_name: "Zoe King",country: "Australia",amount: 15.00},
{full_name: "خلود حسن", country: "Saudi Arabia",amount: 60.0},
{full_name: "هشام عادل", country: "Egypt",amount: 45.00},
{full_name: "Ava Thompson", country: "USA" ,amount: 65.00},
{full_name: "باسم خالد", country: "Jordan",amount: 35.0},
{full_name: "Sophia Evans", country: "Canada",amount: 80.00},
{full_name: "ريم محممد", country: "Egypt",amount: 50.00},
        
];
function Notifications() {
  const { t, i18n } = useTranslation();
  const [currentNotif, setCurrentNotif] = useState(null);

  const generateRandomNotification = () => {
    const randomDonor = donors[Math.floor(Math.random() * donors.length)];
    return { ...randomDonor, id: Math.random().toString(36).substr(2, 9) };
  };

  useEffect(() => {
    // عرض أول إشعار عند البداية
    setCurrentNotif(generateRandomNotification());

    const interval = setInterval(() => {
      setCurrentNotif(generateRandomNotification());
    }, 15000); // كل 30 ثانية

    return () => clearInterval(interval);
  }, []);

  if (!currentNotif) return null;

  return (
    <div style={{
      position: "fixed",
      top: 50, // إذا عندك Navbar ثابت ارتفاعه 50px
      left: 0,
      width: "100%",
      background: "#0ab56eff", // خلفية بلون ثابت
      color: "#000000ff",
      textAlign: "center",
      padding: "15px 0",
      fontSize: "16px",
      fontWeight: "bold",
      zIndex: 9999,
      transition: "transform 0.5s ease-in-out, opacity 0.5s ease-in-out",
    }}>
        {t("donatte")}{currentNotif.full_name} {t("from")} {currentNotif.country} {currentNotif.amount}$ 
        </div>
      
    
  );
}

export default Notifications;
