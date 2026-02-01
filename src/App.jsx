import { use, useEffect } from "react"
import Prayer from "./components/Prayer"
import { useState } from "react"




function App() {

const [ prayerTimes, setPrayerTimes ] = useState({})
const [ dateTime, setDateTime ] = useState('')
const [ city, setCity ] = useState('rabat')


  const cities= [
    {name: 'الدار البيضاء', value: 'casablanca' },
    {name: 'الرباط', value: 'rabat' },
    {name: 'مراكش', value: 'marrakesh' },
    {name: 'فاس', value: 'fes' },
    {name: 'طنجة', value: 'tangier' },
    {name: 'أكادير', value: 'agadir' },
    {name: 'وجدة', value: 'oujda' },
    {name: 'تطوان', value: 'tetouan' },
    {name: 'العيون', value: 'laayoune' },
    {name: 'السمارة', value: 'es-semera' },
    {name: 'الداخلة', value: 'dakhla' },
    {name:'الجديدة', value: 'el-jadida' } 

  ]
   

    useEffect(() => {
      const fetchPrayerTimes = async ()=>{
        try{
          const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/01-02-2026?city=${city}&country=Morocco`)
          const data_Prayer = await response.json()
           setPrayerTimes(data_Prayer.data .timings)
            setDateTime(data_Prayer.data .date.readable) 

          console.log(data_Prayer.data.date.gregorian.date)
         
        } catch(error){console.error(error)}
      }
      fetchPrayerTimes()
    }, [city])

 


  return (
    <>
     <section>
      <div className="container">
        <div className="top-section">
          <div className="city">
            <h3>المدينة</h3>

            <select name="" id="" onChange={(e)=>setCity (e.target.value)}>
              {cities.map((city)=>(
                <option key={city.value} value={city.value}>{city.name}</option>
              ))}
            </select>

          </div>
          <div className="date">
            <h3>مواعيد الصلاة</h3>
            <h4>{dateTime}</h4>

          </div>
        </div>
        <Prayer name='الفجر' time={prayerTimes.Fajr}/>
        <Prayer name='الظهر' time={prayerTimes.Dhuhr}/>
        <Prayer name='العصر' time={prayerTimes.Asr}/>
        <Prayer name='المغرب' time={prayerTimes.Maghrib}/>
        <Prayer name='العشاء' time={prayerTimes.Isha}/>
        
      </div>
     </section>
    </>
  )
}

export default App
