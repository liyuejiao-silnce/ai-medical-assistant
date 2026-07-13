import { useState } from 'react'
import { ToastProvider } from './components/Toast'
import HomePage from './pages/HomePage'
import ChatPage from './pages/ChatPage'
import ResultPage from './pages/ResultPage'
import SummaryPage from './pages/SummaryPage'
import ReportPage from './pages/ReportPage'
import DoctorListPage from './pages/DoctorListPage'
import BookingPage from './pages/BookingPage'

export default function App() {
  const [page, setPage] = useState('home')
  const [chatTopic, setChatTopic] = useState('')
  const [medicalResult, setMedicalResult] = useState(null)
  const [lastMessage, setLastMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [summaryData, setSummaryData] = useState(null)
  const [doctorDept, setDoctorDept] = useState('全科')
  const [doctorReturnPage, setDoctorReturnPage] = useState('home')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [bookingType, setBookingType] = useState('online')

  const navigate = (target, topic) => {
    if (target === 'chat') setChatTopic(topic || '')
    setPage(target)
  }

  const handleGenerateResult = ({ medicalData, lastMessage: msg, chatHistory: history }) => {
    setMedicalResult(medicalData)
    setLastMessage(msg)
    setChatHistory(history)
    setPage('result')
  }

  const handleGenerateSummary = (data) => {
    setSummaryData(data)
    setPage('summary')
  }

  const handleShowDoctors = (dept, returnTo) => {
    setDoctorDept(dept || '全科')
    setDoctorReturnPage(returnTo)
    setPage('doctors')
  }

  const handleBooking = (doctor, type) => {
    setSelectedDoctor(doctor)
    setBookingType(type)
    setPage('booking')
  }

  return (
    <ToastProvider>
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'report' && (
        <ReportPage
          onBack={() => setPage('home')}
          onShowDoctors={(dept) => handleShowDoctors(dept, 'report')}
        />
      )}
      {page === 'doctors' && (
        <DoctorListPage
          onBack={() => setPage(doctorReturnPage)}
          onBooking={handleBooking}
          department={doctorDept}
        />
      )}
      {page === 'booking' && (
        <BookingPage
          onBack={() => setPage('doctors')}
          doctor={selectedDoctor}
          bookingType={bookingType}
          department={doctorDept}
        />
      )}
      {page === 'chat' && (
        <ChatPage
          onBack={() => { setPage('home'); setChatTopic('') }}
          initialTopic={chatTopic}
          onGenerateResult={handleGenerateResult}
        />
      )}
      {page === 'result' && (
        <ResultPage
          onBack={() => setPage('chat')}
          onGenerateSummary={handleGenerateSummary}
          onShowDoctors={(dept) => handleShowDoctors(dept, 'result')}
          data={medicalResult}
          lastMessage={lastMessage}
          chatHistory={chatHistory}
        />
      )}
      {page === 'summary' && (
        <SummaryPage
          onBack={() => setPage('result')}
          data={summaryData}
        />
      )}
    </ToastProvider>
  )
}
