export type WeatherData = {
  lon: number,
  lat: number,
  description: string,
  temp: number,
  feels_like: number,
  windSpeed: number,
  windDeg: number,
  name: string
}

export function responseToWeatherData(response: any): WeatherData {
  return {
    lon: response.coord.lon,
    lat: response.coord.lat,
    description: response.weather?.[0]?.description ?? "",  //Varmuuden vuoksi, kun luetaan objektin sisältä
    temp: response.main.temp,
    feels_like: response.main.feels_like,
    windSpeed: response.wind.speed,
    windDeg: response.wind.deg,
    name: response.name
  }
}
