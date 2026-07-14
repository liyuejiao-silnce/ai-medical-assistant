import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useToast } from '../components/Toast'
import { HOT_CITIES, searchCities } from '../data/cityData'
import { getSavedCity, saveCity, getCurrentLocationCity } from '../data/locationUtils'
import './LocationSelectPage.css'

export default function LocationSelectPage({ onBack, onCitySelected }) {
  const { showToast } = useToast()
  const savedCity = getSavedCity()
  const [currentCity, setCurrentCity] = useState(savedCity)
  const [currentDistrict, setCurrentDistrict] = useState('')
  const [search, setSearch] = useState('')
  const [locating, setLocating] = useState(false)

  const filtered = search.trim() ? searchCities(search) : []

  const handleSelect = (city) => {
    saveCity(city)
    setCurrentCity(city)
    setCurrentDistrict('')
    onCitySelected && onCitySelected(city)
    onBack && onBack()
  }

  const handleLocate = async () => {
    setLocating(true)
    try {
      const result = await getCurrentLocationCity()
      const city = result.city
      saveCity(city)
      setCurrentCity(city)
      if (result.district) setCurrentDistrict(result.district)
      onCitySelected && onCitySelected(city)
      showToast(`已定位到${city}`)
      setTimeout(() => onBack && onBack(), 800)
    } catch (err) {
      if (err.message === 'PERMISSION_DENIED') {
        showToast('你已拒绝定位权限，可手动选择城市')
      } else {
        showToast('定位失败，请手动选择城市')
      }
    } finally {
      setLocating(false)
    }
  }

  return (
    <div className="lsp-container">
      <TopBar title="选择地区" onBack={onBack} />
      <main className="lsp-content">
        {/* 当前定位 */}
        <div className="lsp-current-card">
          <div className="lsp-current-info">
            <span className="lsp-current-icon">{locating ? '⏳' : '📍'}</span>
            <div>
              <p className="lsp-current-label">{locating ? '正在定位...' : '当前城市'}</p>
              <p className="lsp-current-name">{locating ? '获取位置中...' : currentCity}</p>
              {currentDistrict && !locating && <p className="lsp-current-district">{currentDistrict}</p>}
            </div>
          </div>
          <button className="lsp-locate-btn" onClick={handleLocate} disabled={locating}>
            {locating ? '⏳ 定位中...' : '🔄 重新定位'}
          </button>
        </div>

        {/* 搜索 */}
        <div className="lsp-search-box">
          <span className="lsp-search-icon">🔍</span>
          <input
            className="lsp-search-input"
            placeholder="搜索城市名称"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 搜索结果 */}
        {search.trim() ? (
          <div className="lsp-city-list">
            {filtered.length > 0 ? (
              filtered.map(c => (
                <div key={c} className={`lsp-city-item ${c === currentCity ? 'lsp-city-item--active' : ''}`}
                  onClick={() => handleSelect(c)}>
                  <span>{c}</span>
                  {c === currentCity && <span className="lsp-check">✓</span>}
                </div>
              ))
            ) : (
              <p className="lsp-no-result">未找到匹配城市</p>
            )}
          </div>
        ) : (
          <>
            {/* 热门城市 */}
            <div className="lsp-section">
              <h3 className="lsp-section-title">🔥 热门城市</h3>
              <div className="lsp-hot-grid">
                {HOT_CITIES.map(c => (
                  <button key={c} className={`lsp-hot-tag ${c === currentCity ? 'lsp-hot-tag--active' : ''}`}
                    onClick={() => handleSelect(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* 全部城市 */}
            <div className="lsp-section">
              <h3 className="lsp-section-title">📍 全部城市</h3>
              <div className="lsp-city-list">
                {searchCities('').map(c => (
                  <div key={c} className={`lsp-city-item ${c === currentCity ? 'lsp-city-item--active' : ''}`}
                    onClick={() => handleSelect(c)}>
                    <span>{c}</span>
                    {c === currentCity && <span className="lsp-check">✓</span>}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
