// App — страница «Выбор даты и времени» (барбершоп, шаг 3 из 5).
//
// Состояние страницы — пять useState:
//   currentMonth, currentYear — какой месяц показан в календаре;
//   selectedDay  — выбранная дата { day, month, year };
//   selectedTime — выбранное время "13:00";
//   slots        — слоты выбранного дня.
import { useState } from "react";
import "./styles/booking.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StepIndicator from "./components/StepIndicator";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import TimeSlots from "./components/TimeSlots";
import BookingBar from "./components/BookingBar";
import { formatDate, shiftMonth } from "./utils/date";
import { getSlotsForDate } from "./data/slots";

// «Сегодня» — настоящая дата. Для проверки можно захардкодить:
// const TODAY = { day: 17, month: 9, year: 2026 };
const now = new Date();
const TODAY = { day: now.getDate(), month: now.getMonth(), year: now.getFullYear() };

function App() {
  const [currentMonth, setCurrentMonth] = useState(TODAY.month);
  const [currentYear, setCurrentYear] = useState(TODAY.year);
  // По умолчанию выбран «сегодня» и показаны его слоты.
  const [selectedDay, setSelectedDay] = useState(TODAY);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlotsForDate(TODAY));

  function handleDayClick(date) {
    setSelectedDay(date);
    setSelectedTime(null); // время другого дня сбрасываем
    setSlots(getSlotsForDate(date));
  }

  function handleMonthChange(step) {
    const next = shiftMonth(currentMonth, currentYear, step);
    setCurrentMonth(next.month);
    setCurrentYear(next.year);
  }

  function handleNext() {
    // Следующего шага (контакты) в этой практике нет — просто сообщаем о выборе.
    alert(`Выбрано: ${formatDate(selectedDay, true)}, ${selectedTime}. Следующий шаг — контакты.`);
  }

  return (
    <div className="page">
      <Header />

      <main className="booking">
        <h1 className="booking__title">Выберите дату и время</h1>
        <StepIndicator current={3} />

        <div className="booking__content">
          <section className="panel calendar">
            <CalendarHeader
              month={currentMonth}
              year={currentYear}
              onPrev={() => handleMonthChange(-1)}
              onNext={() => handleMonthChange(1)}
            />
            <CalendarGrid
              month={currentMonth}
              year={currentYear}
              today={TODAY}
              selectedDay={selectedDay}
              onDayClick={handleDayClick}
            />
          </section>

          <TimeSlots
            selectedDay={selectedDay}
            slots={slots}
            selectedTime={selectedTime}
            onTimeClick={setSelectedTime}
          />
        </div>

        <BookingBar
          selectedDay={selectedDay}
          selectedTime={selectedTime}
          onBack={() => window.history.back()}
          onNext={handleNext}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
