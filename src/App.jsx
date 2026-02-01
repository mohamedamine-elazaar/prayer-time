import { use, useEffect } from "react"
import Prayer from "./components/Prayer"




function App() {

const [ prayerTimes, setPrayerTimes ] = useState({})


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
          const response = await fetch("https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Eg&country=Cairo")
          const data_Prayer = await response.json()
           setPrayerTimes(data_Prayer.data .timings)

          console.log(data_Prayer.data .timings)
         
        } catch(error){console.error(error)}
      }
      fetchPrayerTimes()
    }, [])

 


  return (
    <>
     <section>
      <div className="container">
        <div className="top-section">
          <div className="city">
            <h3>المدينة</h3>

            <select name="" id="">
              {cities.map((city)=>(
                <option key={city.value} value={city.value}>{city.name}</option>
              ))}
            </select>

          </div>
          <div className="date">
            <h3>مواعيد الصلاة</h3>
            <h4>2/1/2026</h4>

          </div>
        </div>
        <Prayer name='الفجر' time='6:57'/>
        <Prayer name='الظهر' time='13:49'/>
        <Prayer name='العصر' time='16:40'/>
        <Prayer name='المغرب' time='19:06'/>
        <Prayer name='العشاء' time='20:22'/>
        
      </div>
     </section>
    </>
  )
}

export default App
