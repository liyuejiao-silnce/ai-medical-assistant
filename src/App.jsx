import { useState } from 'react'
import { ToastProvider } from './components/Toast'
import HomePage from './pages/HomePage'
import ChatPage from './pages/ChatPage'
import ResultPage from './pages/ResultPage'
import SummaryPage from './pages/SummaryPage'
import ReportPage from './pages/ReportPage'
import DoctorListPage from './pages/DoctorListPage'
import DoctorDetailPage from './pages/DoctorDetailPage'
import BookingPage from './pages/BookingPage'
import HealthRecordPage from './pages/HealthRecordPage'
import AiSummaryDetailPage from './pages/AiSummaryDetailPage'
import ConsultationRecordsPage from './pages/ConsultationRecordsPage'
import ConsultationRecordDetailPage from './pages/ConsultationRecordDetailPage'
import AppointmentPage from './pages/AppointmentPage'
import ScheduleSelectPage from './pages/ScheduleSelectPage'
import AppointmentConfirmPage from './pages/AppointmentConfirmPage'
import AppointmentSuccessPage from './pages/AppointmentSuccessPage'
import AppointmentRecordsPage from './pages/AppointmentRecordsPage'
import AppointmentDetailPage from './pages/AppointmentDetailPage'
import MessageCenterPage from './pages/MessageCenterPage'
import MessageDetailPage from './pages/MessageDetailPage'
import NotificationSettingsPage from './pages/NotificationSettingsPage'
import ProfilePage from './pages/ProfilePage'
import ProfileDetailPage from './pages/ProfileDetailPage'
import EditProfilePage from './pages/EditProfilePage'
import SettingsPage from './pages/SettingsPage'
import PrivacySecurityPage from './pages/PrivacySecurityPage'
import AboutPage from './pages/AboutPage'
import LocationSelectPage from './pages/LocationSelectPage'
import NearbyHospitalsPage from './pages/NearbyHospitalsPage'
import HospitalDetailPage from './pages/HospitalDetailPage'
import HospitalDoctorsPage from './pages/HospitalDoctorsPage'
import HospitalRoutePage from './pages/HospitalRoutePage'
import VisitReminderPage from './pages/VisitReminderPage'
import XiaoyiAIPage from './pages/XiaoyiAIPage'
import ProjectIntroPage from './pages/ProjectIntroPage'
import { getSavedCity, saveCity } from './data/locationUtils'

export default function App() {
  const [page, setPage] = useState('home')
  const [chatTopic, setChatTopic] = useState('')
  const [medicalResult, setMedicalResult] = useState(null)
  const [lastMessage, setLastMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [summaryData, setSummaryData] = useState(null)
  const [doctorDept, setDoctorDept] = useState('全部')
  const [doctorReturnPage, setDoctorReturnPage] = useState('home')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [bookingType, setBookingType] = useState('online')
  const [detailId, setDetailId] = useState('')
  // 预约流程临时状态
  const [apptData, setApptData] = useState({})
  // 消息
  const [selectedMessage, setSelectedMessage] = useState(null)
  // 城市
  const [selectedCity, setSelectedCity] = useState(() => getSavedCity())
  // 医院
  const [selectedHospital, setSelectedHospital] = useState(null)
  const [routeHospital, setRouteHospital] = useState(null)
  const [routeAppointment, setRouteAppointment] = useState(null)
  const [reminderHospital, setReminderHospital] = useState(null)
  const [reminderAppointment, setReminderAppointment] = useState(null)

  const navigate = (target, topic) => {
    if (target === 'chat') setChatTopic(topic || '')
    if (target === 'doctors') setDoctorDept(topic || '全部')
    if (['summary-detail','record-detail','appointment-detail'].includes(target)) setDetailId(topic || '')
    setPage(target)
  }

  const handleGenerateResult = ({ medicalData, lastMessage: msg, chatHistory: history }) => {
    setMedicalResult(medicalData); setLastMessage(msg); setChatHistory(history); setPage('result')
  }
  const handleGenerateSummary = (data) => { setSummaryData(data); setPage('summary') }
  const handleShowDoctors = (dept, returnTo) => { setDoctorDept(dept || '全部'); setDoctorReturnPage(returnTo || 'home'); setPage('doctors') }
  const handleBooking = (doctor, type) => { setSelectedDoctor(doctor); setBookingType(type); setPage('booking') }
  const handleDoctorDetail = (doctor) => { setSelectedDoctor(doctor); setPage('detail') }

  // 预约挂号流程
  const handleStartAppointment = (doctor) => { setSelectedDoctor(doctor || {}); setApptData({}); setPage('appointment') }
  const handleScheduleNext = (slot) => { setApptData(prev => ({ ...prev, slot })); setPage('appointment-confirm') }
  const handleApptSuccess = (apt) => { setApptData(prev => ({ ...prev, apt })); setPage('appointment-success') }

  return (
    <ToastProvider>
      {/* ========== 主页 ========== */}
      {page === 'home' && <HomePage onNavigate={navigate} />}

      {/* ========== 我的 / 个人中心 ========== */}
      {page === 'profile' && <ProfilePage onBack={() => setPage('home')} onNavigate={navigate} />}
      {page === 'profile-detail' && <ProfileDetailPage onBack={() => setPage('profile')} onEdit={() => setPage('edit-profile')} />}
      {page === 'edit-profile' && <EditProfilePage onBack={() => setPage('profile-detail')} onSaved={() => { setPage('profile-detail') }} />}
      {page === 'settings' && <SettingsPage onBack={() => setPage('profile')} onNavigate={navigate} />}
      {page === 'privacy' && <PrivacySecurityPage onBack={() => setPage('settings')} />}
      {page === 'about' && <AboutPage onBack={() => setPage('settings')} onNavigate={navigate} />}

      {/* ========== 健康档案 ========== */}
      {page === 'health-profile' && <HealthRecordPage onBack={() => setPage('profile')} onNavigate={navigate} onShowDoctors={handleShowDoctors} onBooking={handleBooking} />}
      {page === 'summary-detail' && <AiSummaryDetailPage onBack={() => setPage('profile')} onShowDoctors={(dept) => handleShowDoctors(dept, 'summary-detail')} onBooking={handleBooking} summaryId={detailId} />}
      {page === 'records' && <ConsultationRecordsPage onBack={() => setPage('profile')} onViewRecord={(id) => navigate('record-detail', id)} />}
      {page === 'record-detail' && <ConsultationRecordDetailPage onBack={() => setPage('records')} onBooking={handleBooking} recordId={detailId} />}

      {/* ========== 报告解读 ========== */}
      {page === 'report' && <ReportPage onBack={() => setPage('home')} onShowDoctors={(dept) => handleShowDoctors(dept, 'report')} onBooking={handleBooking} />}

      {/* ========== 找医生 ========== */}
      {page === 'doctors' && <DoctorListPage onBack={() => setPage(doctorReturnPage)} onNavigate={navigate} onBooking={handleBooking} onDetail={handleDoctorDetail} onAppointment={handleStartAppointment} department={doctorDept} />}
      {page === 'detail' && <DoctorDetailPage onBack={() => setPage('doctors')} onBooking={handleBooking} onAppointment={handleStartAppointment} doctor={selectedDoctor} />}
      {page === 'booking' && <BookingPage onBack={() => setPage('doctors')} doctor={selectedDoctor} bookingType={bookingType} department={doctorDept} />}

      {/* ========== 预约挂号流程 ========== */}
      {page === 'appointment' && <AppointmentPage onBack={() => setPage('detail')} onNext={(type) => { setApptData(prev => ({ ...prev, apptType: type })); setPage('schedule') }} doctor={selectedDoctor} />}
      {page === 'schedule' && <ScheduleSelectPage onBack={() => setPage('appointment')} onNext={handleScheduleNext} />}
      {page === 'appointment-confirm' && <AppointmentConfirmPage onBack={() => setPage('schedule')} onSuccess={handleApptSuccess} doctor={selectedDoctor} slot={apptData.slot || {}} apptType={apptData.apptType || '普通门诊'} />}
      {page === 'appointment-success' && (
        <AppointmentSuccessPage
          onBack={() => setPage('home')}
          onViewDetail={(apt) => { setDetailId(apt.id); setPage('appointment-detail') }}
          onGoHome={() => setPage('home')}
          onViewRoute={(h, apt) => { setRouteHospital(h); setRouteAppointment(apt || apptData.apt); setPage('hospital-route') }}
          onSetReminder={(h, apt) => { setReminderHospital(h); setReminderAppointment(apt || apptData.apt); setPage('visit-reminder') }}
          appointment={apptData.apt || {}}
        />
      )}

      {/* ========== 我的预约 ========== */}
      {page === 'my-appointments' && <AppointmentRecordsPage onBack={() => setPage('profile')} onViewDetail={(id) => navigate('appointment-detail', id)} />}
      {page === 'appointment-detail' && (
        <AppointmentDetailPage
          onBack={() => setPage('my-appointments')}
          onGoHome={() => setPage('home')}
          onViewRoute={(h, apt) => { setRouteHospital(h); setRouteAppointment(apt); setPage('hospital-route') }}
          onSetReminder={(h, apt) => { setReminderHospital(h); setReminderAppointment(apt); setPage('visit-reminder') }}
          appointmentId={detailId}
        />
      )}

      {/* ========== 地区选择 ========== */}
      {page === 'location' && (
        <LocationSelectPage
          onBack={() => setPage('home')}
          onCitySelected={(city) => { setSelectedCity(city); saveCity(city) }}
        />
      )}

      {/* ========== 小医数字助手 ========== */}
      {page === 'xiaoyi' && <XiaoyiAIPage onBack={() => setPage('home')} onNavigate={navigate} />}

      {/* ========== 项目说明 ========== */}
      {page === 'project-intro' && <ProjectIntroPage onBack={() => setPage('home')} onNavigate={navigate} />}

      {/* ========== 路线 & 提醒 ========== */}
      {page === 'hospital-route' && (
        <HospitalRoutePage
          onBack={() => setPage(routeAppointment ? 'appointment-detail' : 'nearby-hospitals')}
          onSetReminder={(h, apt) => { setReminderHospital(h); setReminderAppointment(apt); setPage('visit-reminder') }}
          hospital={routeHospital}
          appointment={routeAppointment}
        />
      )}
      {page === 'visit-reminder' && (
        <VisitReminderPage
          onBack={() => setPage('hospital-route')}
          hospital={reminderHospital}
          appointment={reminderAppointment}
        />
      )}

      {/* ========== 附近医院 ========== */}
      {page === 'nearby-hospitals' && (
        <NearbyHospitalsPage
          onBack={() => setPage('home')}
          onViewHospital={(h) => { setSelectedHospital(h); setPage('hospital-detail') }}
          onViewRoute={(h) => { setRouteHospital(h); setRouteAppointment(null); setPage('hospital-route') }}
          onFindDoctors={(h) => { setSelectedHospital(h); setPage('hospital-doctors') }}
        />
      )}
      {page === 'hospital-detail' && (
        <HospitalDetailPage
          onBack={() => setPage('nearby-hospitals')}
          onFindDoctors={(h) => { setSelectedHospital(h); setPage('hospital-doctors') }}
          onAppointment={(h) => { setDoctorDept((h.departments||[])[0]||'全部'); setPage('doctors') }}
          onViewRoute={(h) => { setRouteHospital(h); setRouteAppointment(null); setPage('hospital-route') }}
          hospital={selectedHospital}
        />
      )}
      {page === 'hospital-doctors' && (
        <HospitalDoctorsPage
          onBack={() => setPage('nearby-hospitals')}
          onBooking={handleBooking}
          onDetail={handleDoctorDetail}
          onAppointment={handleStartAppointment}
          hospital={selectedHospital}
        />
      )}

      {/* ========== 消息中心 ========== */}
      {page === 'messages' && (
        <MessageCenterPage
          onBack={() => setPage('home')}
          onNavigate={navigate}
          onViewMessage={(m) => { setSelectedMessage(m); setPage('message-detail') }}
          onSettings={() => setPage('notify-settings')}
        />
      )}
      {page === 'message-detail' && (
        <MessageDetailPage
          onBack={() => setPage('messages')}
          message={selectedMessage}
          onNavigate={(target) => { setPage(target === 'records' ? 'records' : target === 'my-appointments' ? 'my-appointments' : target === 'report' ? 'report' : 'home') }}
        />
      )}
      {page === 'notify-settings' && <NotificationSettingsPage onBack={() => setPage('messages')} />}

      {/* ========== AI 对话 ========== */}
      {page === 'chat' && <ChatPage onBack={() => { setPage('home'); setChatTopic('') }} onNavigate={navigate} initialTopic={chatTopic} onGenerateResult={handleGenerateResult} />}
      {page === 'result' && <ResultPage onBack={() => setPage('chat')} onGenerateSummary={handleGenerateSummary} onShowDoctors={(dept) => handleShowDoctors(dept, 'result')} data={medicalResult} lastMessage={lastMessage} chatHistory={chatHistory} />}
      {page === 'summary' && <SummaryPage onBack={() => setPage('result')} data={summaryData} />}
    </ToastProvider>
  )
}
