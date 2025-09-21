import LPrayer from "./assets/Component/LPryer";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [prayerTime, setPrayerTime] = useState({});
  const [dateTime, setDateTime] = useState("");
  const [city, setCity] = useState("Homs");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cities = [
    { name: "حمص", value: "Homs" },
    { name: "ادلب", value: "Idlib" },
    { name: "الحسكة", value: "Al-Hasakah" },
    { name: "اللاذقية", value: "Latakia" },
    { name: "السويداء", value: "As-Suwayda" },
    { name: "القنيظرة", value: "Quneitra" },
    { name: "حلب", value: "Aleppo" },
    { name: "حماة", value: "Hama" },
    { name: "درعا", value: "Daraa" },
    { name: "دير الزور", value: "Deir ez-Zor" },
    { name: "دمشق", value: "Damascus" },
    { name: "ريف دمشق", value: "Rif Dimashq" },
    { name: "طرطوس", value: "Tartus" },
  ];

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Syria&method=2`
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        if (data.code !== 200) {
          throw new Error("API returned an error");
        }

        setPrayerTime(data.data.timings);
        setDateTime(data.data.date.gregorian.date);
        setError(null);
      } catch (error) {
        console.error("Error fetching prayer times:", error);
        setError("حدث خطأ في جلب البيانات. يرجى المحاولة لاحقاً");
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, [city]);

  // استبدل if statements الخاصة بالتحميل والخطأ بهذا الكود:
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">جاري تحميل مواقيت الصلاة...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <p className="error-text">{error}</p>
        <button
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }
  return (
    <section>
      <div className="container">
        <div className="top_sec">
          <div className="city">
            <h3 className="cityName">المدينة</h3>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((cityItem) => (
                <option key={cityItem.value} value={cityItem.value}>
                  {cityItem.name}
                </option>
              ))}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>
        <LPrayer name="الفجر" time={prayerTime.Fajr} />
        <LPrayer name="شروق الشمس" time={prayerTime.Sunrise} />
        <LPrayer name="الظهر" time={prayerTime.Dhuhr} />
        <LPrayer name="العصر" time={prayerTime.Asr} />
        <LPrayer name="المغرب" time={prayerTime.Maghrib} />
        <LPrayer name="العشاء" time={prayerTime.Isha} />
      </div>
    </section>
  );
}

export default App;
