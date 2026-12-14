// App — страница «Выбор даты и времени» (Sadovaya Barbershop, шаг 3 из 5),
// данные приходят с имитационного сервера.
//
// Два запроса, у каждого три состояния (loading, error, data):
//   1. fetchToday() — один раз при открытии страницы.
//      Пока грузится — «Загрузка…», при ошибке — сообщение.
//   2. fetchSlots(date) — когда стал известен «сегодня»
//      и при каждом клике по дню. Пока грузится — «Загрузка слотов…».
import { useState, useEffect, useRef } from "react";
import "./styles/booking.css";
import { fetchToday, fetchSlots } from "./api";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StepIndicator from "./components/StepIndicator";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import TimeSlots from "./components/TimeSlots";
import BookingBar from "./components/BookingBar";
import { formatDate, isSameDate, shiftMonth } from "./utils/date";

function App() {
  // «Сегодня» с сервера.
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  // Календарь и выбор.
  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Слоты выбранного дня с сервера.
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  // Дата последнего запроса слотов. Если пользователь быстро
  // кликает по дням, ответы могут прийти не по порядку —
  // берём только ответ на последний запрос.
  const lastSlotsRequest = useRef(null);

  // «Сегодня» пришло: открываем календарь на этом месяце,
  // выбираем сам «сегодня» и запрашиваем его слоты.
  function handleTodayLoaded(data) {
    setToday(data);
    setCurrentMonth(data.month);
    setCurrentYear(data.year);
    setSelectedDay(data);
    setTodayLoading(false);
    loadSlots(data);
  }

  function handleTodayError(err) {
    setTodayError(err.message);
    setTodayLoading(false);
  }

  function requestToday() {
    return fetchToday().then(handleTodayLoaded).catch(handleTodayError);
  }

  // Кнопка «Повторить» после ошибки.
  function retryToday() {
    setTodayLoading(true);
    setTodayError(null);
    requestToday();
  }

  async function loadSlots(date) {
    lastSlotsRequest.current = date;
    try {
      setSlotsLoading(true);
      setSlotsError(null);
      setSlots([]);
      const data = await fetchSlots(date);
      // Ответ на устаревший запрос — пропускаем.
      if (!isSameDate(data.date, lastSlotsRequest.current)) return;
      setSlots(data.slots);
      setSlotsLoading(false);
    } catch (err) {
      if (!isSameDate(date, lastSlotsRequest.current)) return;
      setSlotsError(err.message);
      setSlotsLoading(false);
    }
  }

  // Один раз при открытии страницы.
  useEffect(() => {
    fetchToday().then(handleTodayLoaded).catch(handleTodayError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDayClick(date) {
    if (isSameDate(date, selectedDay) && !slotsError) return;
    setSelectedDay(date);
    setSelectedTime(null); // время другого дня сбрасываем
    loadSlots(date);
  }

  function handleMonthChange(step) {
    const next = shiftMonth(currentMonth, currentYear, step);
    setCurrentMonth(next.month);
    setCurrentYear(next.year);
  }

  function handleNext() {
    // Следующего шага (контакты) в этой практике нет — просто сообщаем о выборе.
    alert(`Выбрано: ${formatDate(selectedDay)} · ${selectedTime}. Следующий шаг — контакты.`);
  }

  function handleBack(event) {
    event.preventDefault();
    window.history.back();
  }

  // Пока «сегодня» не пришло — заглушка. Шапка, шаги и подвал на месте.
  if (todayLoading || todayError) {
    return (
      <div className="page">
        <Header />
        <StepIndicator current={3} />
        <main className="booking">
          {todayLoading ? (
            <div className="status">
              <p>Загрузка…</p>
            </div>
          ) : (
            <div className="status status--error">
              <p className="status__title">Не удалось загрузить календарь</p>
              <p>{todayError}</p>
              <button className="button button--secondary" type="button" onClick={retryToday}>
                Повторить
              </button>
            </div>
          )}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page">
      <Header />
      <StepIndicator current={3} />

      <main className="booking">
        <div className="booking__heading">
          <a className="booking__back" href="#" onClick={handleBack}>
            ← Назад
          </a>
          <h1 className="booking__title">Выберите дату и время</h1>
        </div>

        <div className="booking__content">
          <section className="card calendar">
            <CalendarHeader
              month={currentMonth}
              year={currentYear}
              onPrev={() => handleMonthChange(-1)}
              onNext={() => handleMonthChange(1)}
            />
            <CalendarGrid
              month={currentMonth}
              year={currentYear}
              today={today}
              selectedDay={selectedDay}
              onDayClick={handleDayClick}
            />
          </section>

          <TimeSlots
            slots={slots}
            selectedTime={selectedTime}
            loading={slotsLoading}
            error={slotsError}
            onTimeClick={setSelectedTime}
            onRetry={() => loadSlots(selectedDay)}
          />
        </div>

        <BookingBar selectedDay={selectedDay} selectedTime={selectedTime} onNext={handleNext} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
