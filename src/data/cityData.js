// ===== 城市数据 =====
export const HOT_CITIES = [
  '北京市', '上海市', '广州市', '深圳市', '杭州市',
  '成都市', '武汉市', '南京市', '西安市', '重庆市',
]

export const ALL_CITIES = [
  '北京市', '上海市', '广州市', '深圳市', '杭州市',
  '成都市', '武汉市', '南京市', '西安市', '重庆市',
  '天津市', '苏州市', '长沙市', '郑州市', '东莞市',
  '青岛市', '沈阳市', '宁波市', '昆明市', '大连市',
  '厦门市', '合肥市', '佛山市', '福州市', '哈尔滨市',
  '济南市', '温州市', '长春市', '石家庄市', '常州市',
  '泉州市', '南宁市', '贵阳市', '南昌市', '太原市',
  '烟台市', '嘉兴市', '南通市', '金华市', '珠海市',
  '惠州市', '徐州市', '海口市', '乌鲁木齐市', '兰州市',
]

export function searchCities(keyword) {
  if (!keyword || !keyword.trim()) return ALL_CITIES
  const kw = keyword.trim().toLowerCase()
  return ALL_CITIES.filter(c => c.toLowerCase().includes(kw))
}
