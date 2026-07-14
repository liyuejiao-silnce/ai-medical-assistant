import { useState, useMemo } from 'react'
import TopBar from '../components/TopBar'
import PrimaryButton from '../components/PrimaryButton'
import { generateSlots } from '../data/mockData'
import './ScheduleSelectPage.css'

export default function ScheduleSelectPage({ onBack, onNext }) {
  const slots = useMemo(() => generateSlots(), [])
  const [activeDay, setActiveDay] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const day = slots[activeDay] || slots[0]

  return (
    <div className="sch-container">
      <TopBar title="选择就诊时间" onBack={onBack} />
      <main className="sch-content">
        <div className="sch-days">
          {slots.map((s, i) => (
            <button key={i} className={`sch-day ${i===activeDay?'sch-day--active':''}`} onClick={()=>{setActiveDay(i);setSelectedSlot(null)}}>
              <span className="sch-day-name">{s.dayName}</span>
              <span className="sch-day-date">{s.dateStr}</span>
            </button>
          ))}
        </div>

        <div className="sch-periods">
          {day.am.length > 0 && (
            <div className="sch-period">
              <h3 className="sch-period-title">☀️ 上午</h3>
              <div className="sch-slot-grid">
                {day.am.map((s,i) => (
                  <button key={i}
                    className={`sch-slot ${s.left===0?'sch-slot--full':''} ${selectedSlot?.time===s.time&&selectedSlot?.dateStr===day.dateStr?'sch-slot--selected':''}`}
                    disabled={s.left===0}
                    onClick={()=>setSelectedSlot({...s, dateStr:day.dateStr, fullDate:day.fullDate, dayName:day.dayName})}
                  >
                    <span className="sch-slot-time">{s.time}</span>
                    <span className="sch-slot-left">{s.left===0?'约满':`剩余${s.left}`}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {day.pm.length > 0 && (
            <div className="sch-period">
              <h3 className="sch-period-title">🌙 下午</h3>
              <div className="sch-slot-grid">
                {day.pm.map((s,i) => (
                  <button key={i}
                    className={`sch-slot ${s.left===0?'sch-slot--full':''} ${selectedSlot?.time===s.time&&selectedSlot?.dateStr===day.dateStr?'sch-slot--selected':''}`}
                    disabled={s.left===0}
                    onClick={()=>setSelectedSlot({...s, dateStr:day.dateStr, fullDate:day.fullDate, dayName:day.dayName})}
                  >
                    <span className="sch-slot-time">{s.time}</span>
                    <span className="sch-slot-left">{s.left===0?'约满':`剩余${s.left}`}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="sch-bottom">
        <PrimaryButton onClick={() => selectedSlot && onNext && onNext(selectedSlot)}>
          {selectedSlot ? `下一步：${selectedSlot.dateStr} ${selectedSlot.time}` : '请选择就诊时间'}
        </PrimaryButton>
      </div>
    </div>
  )
}
